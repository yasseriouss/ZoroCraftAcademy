"""
SWOOD PDF → HTML Converter v3
- Filters repeated logos using XREF counts
- Generates clickable Table of Contents (TOC) pointing to chapters
- Outputs clean content fragments
"""
import fitz  # PyMuPDF
import os

PDF_MAP = {
    "SWOOD Design - Training manual 2020.pdf": "swood-design",
    "SWOODCAM - Training manual 2020.pdf": "swoodcam",
    "SWOOD - Custom Connector Creation.pdf": "connectors",
    "SWOOD - SWOODCAM Tool Simulation.pdf": "tool-simulation",
    "SWOOD - Simplified approach for SWOODBox.pdf": "swoodbox",
    "SWOODCAM-NESTING_2017-EN.pdf": "nesting",
}

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
CONTENT_DIR = os.path.join(BASE_DIR, "platform", "content")

def is_solid_or_junk_image(doc, xref, min_size=60):
    """Return True if image is mostly a single color, too small, or orange-ish."""
    try:
        pix = fitz.Pixmap(doc, xref)
        if pix.n > 4:
            pix = fitz.Pixmap(fitz.csRGB, pix)
        w, h = pix.width, pix.height
        if w < min_size or h < min_size:
            pix = None
            return True
            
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
            if len(colors) > 12:
                pix = None
                return False
                
        if len(colors) <= 4:
            pix = None
            return True
            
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
            pix = None
            return True
            
        pix = None
        return False
    except Exception:
        return True


def convert_pdf(pdf_path, module_id):
    print(f"\n📄 Converting: {os.path.basename(pdf_path)}")
    out_dir = os.path.join(CONTENT_DIR, module_id)
    img_dir = os.path.join(out_dir, "images")
    if os.path.exists(img_dir):
        for f in os.listdir(img_dir):
            os.remove(os.path.join(img_dir, f))
    os.makedirs(img_dir, exist_ok=True)
    
    doc = fitz.open(pdf_path)
    total = len(doc)
    kept_images = 0
    skipped_images = 0
    
    # 1. Count image XREFs to find repeated logos/headers
    image_xref_counts = {}
    for pnum in range(total):
        for img_info in doc[pnum].get_images(full=True):
            xref = img_info[0]
            image_xref_counts[xref] = image_xref_counts.get(xref, 0) + 1
            
    pages_html = []
    
    # 2. Extract Document TOC and build a clickable list
    toc = doc.get_toc()
    if toc:
        pages_html.append('<div class="manual-toc"><h2>📖 Table of Contents</h2><ul>')
        for level, title, page_num in toc:
            indent = (level - 1) * 20
            title_clean = title.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
            pages_html.append(f'<li style="margin-left: {indent}px"><a href="#page-{page_num}" onclick="document.getElementById(\'page-{page_num}\').scrollIntoView({{behavior:\'smooth\', block:\'start\'}}); return false;">{title_clean}</a></li>')
        pages_html.append('</ul></div>\n')
    
    # 3. Process Pages
    for pnum in range(total):
        page = doc[pnum]
        pw, ph = page.rect.width, page.rect.height
        elements = []
        
        # Text
        blocks = page.get_text("dict", flags=fitz.TEXT_PRESERVE_WHITESPACE)["blocks"]
        for block in blocks:
            if block.get("type") != 0:
                continue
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
                if not line_text: continue
                if line_text.isdigit() and len(line_text) <= 3: continue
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
            # Skip logos/headers (appear on > 3 pages)
            if image_xref_counts.get(xref, 0) > 3:
                skipped_images += 1
                continue
                
            if is_solid_or_junk_image(doc, xref):
                skipped_images += 1
                continue
            
            try:
                pix = fitz.Pixmap(doc, xref)
                if pix.n > 4: pix = fitz.Pixmap(fitz.csRGB, pix)
                fname = f"p{pnum + 1}_img{img_idx + 1}.png"
                fpath = os.path.join(img_dir, fname)
                pix.save(fpath)
                kept_images += 1
                
                y_pos = ph / 2
                try:
                    rects = page.get_image_rects(img_info)
                    if rects: y_pos = rects[0].y0
                except: pass
                
                elements.append((y_pos, f'<figure><img src="content/{module_id}/images/{fname}" alt="" loading="lazy"></figure>'))
                pix = None
            except Exception:
                skipped_images += 1
        
        elements.sort(key=lambda e: e[0])
        if elements:
            content = "\n".join(el[1] for el in elements)
            pages_html.append(f'<section class="manual-page" id="page-{pnum+1}">\n{content}\n</section>')
        
        if (pnum + 1) % 30 == 0:
            print(f"   {pnum+1}/{total} pages...")
    
    doc.close()
    out_path = os.path.join(out_dir, "content.html")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("\n\n".join(pages_html))
    
    print(f"   ✅ {total} pages → {kept_images} images kept, {skipped_images} skipped (repeats/junk removed)")
    return out_path


def main():
    print("=" * 55)
    print("  SWOOD PDF → HTML Converter v3 (TOC & Logos)")
    print("=" * 55)
    os.makedirs(CONTENT_DIR, exist_ok=True)
    
    for pdf_name, mod_id in PDF_MAP.items():
        path = os.path.join(BASE_DIR, pdf_name)
        if os.path.exists(path):
            convert_pdf(path, mod_id)
        else:
            print(f"  ⚠️  Not found: {pdf_name}")
            
    print("\n" + "=" * 55)
    print("  All done! Content in:", CONTENT_DIR)
    print("=" * 55)


if __name__ == "__main__":
    main()
