"""
SWOOD Master PDF Conversion Pipeline
------------------------------------
This script processes new PDF manuals in three stages:
1. Extract PDF to HTML (PyMuPDF)
2. Fix HTML structure (BeautifulSoup) 
3. Translate to Arabic (Gemini API)
"""

import fitz  # PyMuPDF
import os
import time
import json
from bs4 import BeautifulSoup
from google import genai

# ==========================================
# CONFIGURATION
# ==========================================
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CONTENT_DIR = os.path.join(BASE_DIR, "platform", "content")

# If you add new PDFs to the directory, map them here:
# "filename.pdf" : "module-folder-name"
PDF_MAP = {
    # e.g., "SWOOD_New_Feature.pdf": "new-feature",
}


# ==========================================
# STAGE 1: PDF EXTRACTION HELPER
# ==========================================
def is_solid_or_junk_image(doc, xref, min_size=60):
    try:
        pix = fitz.Pixmap(doc, xref)
        if pix.n > 4: pix = fitz.Pixmap(fitz.csRGB, pix)
        w, h = pix.width, pix.height
        if w < min_size or h < min_size: return True
        
        samples = pix.samples
        bpp = pix.n
        total_pixels = w * h
        step = max(1, total_pixels // 200)
        colors = set()
        
        for i in range(0, total_pixels, step):
            offset = i * bpp
            if offset + bpp <= len(samples):
                px = samples[offset:offset + bpp]
                quantised = tuple(b // 32 for b in px[:3])
                colors.add(quantised)
            if len(colors) > 12: return False
                
        if len(colors) <= 4: return True
        
        orange_count = 0
        sample_count = 0
        for i in range(0, total_pixels, step):
            offset = i * bpp
            if offset + 2 < len(samples):
                r, g, b = samples[offset], samples[offset+1], samples[offset+2]
                sample_count += 1
                if r > 180 and 60 < g < 170 and b < 100:
                    orange_count += 1
        if sample_count > 0 and orange_count / sample_count > 0.5:
            return True
        return False
    except Exception:
        return True

def extract_pdf_to_html(pdf_path, module_id):
    print(f"\n[STAGE 1] Extracting: {os.path.basename(pdf_path)}")
    out_dir = os.path.join(CONTENT_DIR, module_id)
    img_dir = os.path.join(out_dir, "images")
    os.makedirs(img_dir, exist_ok=True)
    
    doc = fitz.open(pdf_path)
    total = len(doc)
    
    # Analyze repeated headers/logos
    image_xref_counts = {}
    for pnum in range(total):
        for img_info in doc[pnum].get_images(full=True):
            xref = img_info[0]
            image_xref_counts[xref] = image_xref_counts.get(xref, 0) + 1
            
    pages_html = []
    
    # TOC
    toc = doc.get_toc()
    if toc:
        pages_html.append('<div class="manual-toc"><h2>📖 Table of Contents</h2><ul>')
        for level, title, page_num in toc:
            indent = (level - 1) * 20
            title_clean = title.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
            pages_html.append(f'<li style="margin-left: {indent}px"><a href="#page-{page_num}" onclick="document.getElementById(\'page-{page_num}\').scrollIntoView({{behavior:\'smooth\', block:\'start\'}}); return false;">{title_clean}</a></li>')
        pages_html.append('</ul></div>\n')
    
    # Extract pages
    for pnum in range(total):
        page = doc[pnum]
        pw, ph = page.rect.width, page.rect.height
        elements = []
        
        # Text
        blocks = page.get_text("dict", flags=fitz.TEXT_PRESERVE_WHITESPACE)["blocks"]
        for block in blocks:
            if block.get("type") != 0: continue
            y_top = block["bbox"][1]
            lines_html = []
            for line in block.get("lines", []):
                spans = line.get("spans", [])
                if not spans: continue
                line_text = ""
                max_size = 0
                is_bold = False
                for span in spans:
                    t = span.get("text", "").strip()
                    if t: line_text += t + " "
                    sz = span.get("size", 10)
                    if sz > max_size: max_size = sz
                    if span.get("flags", 0) & 2**4: is_bold = True
                
                line_text = line_text.strip()
                if not line_text or (line_text.isdigit() and len(line_text) <= 3): continue
                if line_text.replace('.', '').replace(' ', '') == '': continue
                
                line_text = line_text.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
                
                if max_size >= 18: lines_html.append(f'<h1>{line_text}</h1>')
                elif max_size >= 14 or (is_bold and max_size >= 12): lines_html.append(f'<h2>{line_text}</h2>')
                elif max_size >= 11 and is_bold: lines_html.append(f'<h3>{line_text}</h3>')
                else: lines_html.append(f'<p>{line_text}</p>')
            
            if lines_html:
                elements.append((y_top, "\n".join(lines_html)))
        
        # Images
        img_list = page.get_images(full=True)
        for img_idx, img_info in enumerate(img_list):
            xref = img_info[0]
            if image_xref_counts.get(xref, 0) > 3 or is_solid_or_junk_image(doc, xref):
                continue
            
            try:
                pix = fitz.Pixmap(doc, xref)
                if pix.n > 4: pix = fitz.Pixmap(fitz.csRGB, pix)
                fname = f"p{pnum + 1}_img{img_idx + 1}.png"
                fpath = os.path.join(img_dir, fname)
                pix.save(fpath)
                
                y_pos = ph / 2
                try:
                    rects = page.get_image_rects(img_info)
                    if rects: y_pos = rects[0].y0
                except: pass
                
                elements.append((y_pos, f'<figure><img src="content/{module_id}/images/{fname}" alt="" loading="lazy"></figure>'))
                pix = None
            except Exception:
                pass
        
        elements.sort(key=lambda e: e[0])
        if elements:
            content = "\n".join(el[1] for el in elements)
            pages_html.append(f'<section class="manual-page" id="page-{pnum+1}">\n{content}\n</section>')
    
    doc.close()
    out_path = os.path.join(out_dir, "content.html")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("\n\n".join(pages_html))
    return out_path


# ==========================================
# STAGE 2: CLEANUP HTML
# ==========================================
def cleanup_html(html_path):
    print(f"[STAGE 2] Cleaning HTML structure: {os.path.basename(html_path)}")
    with open(html_path, 'r', encoding='utf-8') as f:
        html = f.read()

    html = html.replace('F IGURE', 'FIGURE').replace('B OARD', 'BOARD')
    soup = BeautifulSoup(html, 'html.parser')

    # Figcaptions
    for p in soup.find_all('p'):
        text = p.get_text().strip()
        if text.upper().startswith('FIGURE ') or text.upper().startswith('TABLE '):
            curr = p.find_previous_sibling()
            figure_node = None
            for _ in range(5):
                if curr and curr.name == 'figure':
                    figure_node = curr
                    break
                if curr: curr = curr.find_previous_sibling()
            if figure_node:
                figcaption = soup.new_tag('figcaption')
                figcaption.string = text
                figure_node.append(figcaption)
                p.decompose()

    # Fake H3 -> Strong
    for h3 in soup.find_all('h3'):
        if 'toc-row' in h3.get('class', []):
            h3.name = 'p'
        else:
            p = soup.new_tag('p')
            strong = soup.new_tag('strong')
            strong.extend(h3.contents)
            p.append(strong)
            h3.replace_with(p)

    # Bullet Points
    for section in soup.find_all('section', class_='manual-page'):
        ul = None
        children = list(section.children)
        for child in children:
            if child.name == 'p':
                text = child.get_text().strip()
                if text == '-':
                    if not ul:
                        ul = soup.new_tag('ul')
                        child.insert_before(ul)
                    next_node = child.find_next_sibling()
                    if next_node and next_node.name == 'p':
                        li = soup.new_tag('li')
                        li.extend(next_node.contents)
                        ul.append(li)
                        child.decompose()
                        next_node.decompose()
                    else:
                        child.decompose()
            elif child.name != 'ul' and str(child).strip():
                ul = None

    # Merge Paragraphs (Simple Sentence Flow)
    for section in soup.find_all('section', class_='manual-page'):
        p_tags = section.find_all('p')
        i = 0
        while i < len(p_tags) - 1:
            curr_p, next_p = p_tags[i], p_tags[i+1]
            if curr_p.parent and next_p.parent and curr_p.next_sibling:
                sib = curr_p.next_sibling
                is_consecutive = False
                while sib:
                    if sib == next_p:
                        is_consecutive = True
                        break
                    if str(sib).strip() != '': break
                    sib = sib.next_sibling
                
                if is_consecutive:
                    t1, t2 = curr_p.get_text().strip(), next_p.get_text().strip()
                    if t1 and t2 and t1[-1] not in ('.', '!', '?', ':'):
                        curr_p.append(" " + t2)
                        next_p.decompose()
                        p_tags.pop(i+1)
                        continue
            i += 1

    with open(html_path, 'w', encoding='utf-8') as f:
        f.write(str(soup))
    return soup


# ==========================================
# STAGE 3: ARABIC TRANSLATION
# ==========================================
def translate_html(html_path, soup):
    print(f"[STAGE 3] Translating to Arabic via Gemini API...")
    out_path = html_path.replace('content.html', 'content-ar.html')
    
    api_key = os.environ.get("GEMINI_API_KEY")
    if not api_key:
        print("[!] ERROR: GEMINI_API_KEY environment variable not set. Skipping translation.")
        print("To run translation: Provide GEMINI_API_KEY as an env variable.")
        return
        
    client = genai.Client(api_key=api_key)
    
    text_nodes_to_translate = []
    texts_to_translate = []
    
    for text_node in soup.find_all(string=True):
        if text_node.parent.name in ['script', 'style', 'head', 'meta', 'link']: continue
        text = str(text_node).strip()
        if text and len(text) > 1 and not text.isnumeric():
            text_nodes_to_translate.append(text_node)
            texts_to_translate.append(text)
            
    if not texts_to_translate:
        print("No text valid for translation found.")
        return
        
    DELIMITER = " ||| "
    current_chunk = ""
    current_nodes = []
    chunks_to_translate = []
    nodes_per_chunk = []
    
    for idx, text in enumerate(texts_to_translate):
        if len(current_chunk) + len(text) + len(DELIMITER) > 4000:
            chunks_to_translate.append(current_chunk)
            nodes_per_chunk.append(current_nodes.copy())
            current_chunk = text
            current_nodes = [text_nodes_to_translate[idx]]
        else:
            if current_chunk: current_chunk += DELIMITER + text
            else: current_chunk = text
            current_nodes.append(text_nodes_to_translate[idx])
            
    if current_chunk:
        chunks_to_translate.append(current_chunk)
        nodes_per_chunk.append(current_nodes)
        
    elements_translated = 0
    print(f"Total phrases: {len(texts_to_translate)}. Grouped in {len(chunks_to_translate)} API requests.")
    
    for i, chunk in enumerate(chunks_to_translate):
        nodes = nodes_per_chunk[i]
        prompt = (
            "Translate the following English text to Arabic. "
            "The text contains multiple segments separated by the delimiter ' ||| '. "
            "You MUST preserve the exact same delimiters ' ||| ' between your translated segments, "
            "and you MUST return exactly the same number of segments. "
            "Do not add any other text, markdown formatting, or notes.\n\n"
            f"{chunk}"
        )
        for _ in range(3):
            try:
                response = client.models.generate_content(
                    model='gemini-2.5-flash',
                    contents=prompt
                )
                break
            except Exception as ex:
                print(f"  [WAIT] API Rate limit backoff... ({ex})")
                time.sleep(20)
        
        translated_chunk = response.text
        time.sleep(5) # Delay 5 seconds between chunks
        
        translated_texts = [t.strip() for t in translated_chunk.split("|||")]
        
        if len(translated_texts) == len(nodes):
            for j, trans_text in enumerate(translated_texts):
                if trans_text:
                    nodes[j].replace_with(trans_text)
                    elements_translated += 1
        else:
            print(f"  [WARN] Delimiter broken in chunk {i+1}. Switching to linear translation for {len(nodes)} nodes (this is slower).")
            for j, node in enumerate(nodes):
                t = str(node).strip()
                for _ in range(3):
                    try:
                        res = client.models.generate_content(
                            model='gemini-2.5-flash',
                            contents=f"Translate this text to Arabic. Output ONLY the translation without quotes:\n\n{t}"
                        )
                        if res.text:
                            node.replace_with(res.text.strip())
                            elements_translated += 1
                        time.sleep(2)
                        break
                    except Exception:
                        time.sleep(20)
                        
        print(f"  -> Batch {i+1}/{len(chunks_to_translate)} done")
        
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(str(soup))
    print(f"[STAGE 3] Translation complete! Translated {elements_translated} phrases. Saved to {out_path}")


# ==========================================
# MAIN ROUTINE
# ==========================================
def main():
    print("=========================================================")
    print("   MASTER PIPELINE: PDF -> Clean HTML -> Arabic HTML   ")
    print("=========================================================")
    
    if not PDF_MAP:
        print("\nNo PDFs configured in PDF_MAP. Please add file mappings at the top of the script!")
        print("Example: PDF_MAP = {'Your_New_Manual.pdf': 'new-module-name'}")
        return

    for pdf_name, module_id in PDF_MAP.items():
        pdf_path = os.path.join(BASE_DIR, pdf_name)
        if not os.path.exists(pdf_path):
            print(f"⚠️  Not found in directory: {pdf_name}")
            continue
            
        print(f"\n🚀 Starting pipeline for: {module_id}")
        
        # 1. Extract
        html_path = extract_pdf_to_html(pdf_path, module_id)
        
        # 2. Cleanup
        soup = cleanup_html(html_path)
        
        # 3. Translate
        translate_html(html_path, soup)
        
    print("\n=========================================================")
    print("  PIPELINE COMPLETE!")
    print("=========================================================")

if __name__ == "__main__":
    main()
