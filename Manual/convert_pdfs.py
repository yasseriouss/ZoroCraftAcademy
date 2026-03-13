"""
Convert SWOOD PDF manuals to HTML files with embedded images.
Each PDF gets its own HTML file in platform/content/<module-id>/
"""
import fitz  # PyMuPDF
import os
import base64

# Map PDF filenames to module IDs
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

def convert_pdf_to_html(pdf_path, module_id):
    """Convert a single PDF to a styled HTML file with images."""
    print(f"  Converting: {os.path.basename(pdf_path)} -> {module_id}/index.html")
    
    out_dir = os.path.join(CONTENT_DIR, module_id)
    os.makedirs(out_dir, exist_ok=True)
    img_dir = os.path.join(out_dir, "images")
    os.makedirs(img_dir, exist_ok=True)
    
    doc = fitz.open(pdf_path)
    total_pages = len(doc)
    
    html_parts = []
    html_parts.append(f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>{module_id} - SWOOD Manual</title>
<style>
  @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap');
  
  * {{ margin: 0; padding: 0; box-sizing: border-box; }}
  
  body {{
    font-family: 'Inter', -apple-system, sans-serif;
    background: #0a0e1a;
    color: #e2e8f0;
    line-height: 1.7;
    padding: 0;
  }}
  
  .page-container {{
    max-width: 900px;
    margin: 0 auto;
    padding: 2rem 1.5rem;
  }}
  
  .page {{
    background: rgba(17, 24, 39, 0.7);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 16px;
    padding: 2.5rem;
    margin-bottom: 2rem;
    backdrop-filter: blur(10px);
    position: relative;
  }}
  
  .page-number {{
    position: absolute;
    top: 1rem;
    right: 1rem;
    background: rgba(59, 130, 246, 0.15);
    color: #60a5fa;
    padding: 0.25rem 0.75rem;
    border-radius: 999px;
    font-size: 0.75rem;
    font-weight: 600;
  }}
  
  .page img {{
    max-width: 100%;
    height: auto;
    border-radius: 8px;
    margin: 1rem 0;
    display: block;
  }}
  
  .page p {{
    margin-bottom: 0.75rem;
    font-size: 0.95rem;
    color: #cbd5e1;
  }}
  
  .page h1, .page h2, .page h3, .page h4 {{
    color: #f1f5f9;
    margin: 1.5rem 0 0.75rem 0;
  }}
  
  .page h1 {{ font-size: 1.8rem; font-weight: 800; }}
  .page h2 {{ font-size: 1.4rem; font-weight: 700; }}
  .page h3 {{ font-size: 1.1rem; font-weight: 600; }}
  
  .page table {{
    width: 100%;
    border-collapse: collapse;
    margin: 1rem 0;
    font-size: 0.85rem;
  }}
  
  .page th, .page td {{
    border: 1px solid rgba(255,255,255,0.1);
    padding: 0.5rem 0.75rem;
    text-align: left;
  }}
  
  .page th {{
    background: rgba(59, 130, 246, 0.1);
    color: #60a5fa;
    font-weight: 600;
  }}
  
  .page ul, .page ol {{
    margin: 0.75rem 0;
    padding-left: 1.5rem;
  }}
  
  .page li {{
    margin-bottom: 0.35rem;
    color: #cbd5e1;
  }}
  
  .page code {{
    background: rgba(255,255,255,0.06);
    padding: 0.15rem 0.4rem;
    border-radius: 4px;
    font-size: 0.85rem;
  }}
  
  .nav-bar {{
    position: sticky;
    top: 0;
    z-index: 10;
    background: rgba(10, 14, 26, 0.95);
    backdrop-filter: blur(20px);
    border-bottom: 1px solid rgba(255,255,255,0.08);
    padding: 0.75rem 1.5rem;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }}
  
  .nav-bar-title {{
    font-weight: 700;
    color: #f1f5f9;
    font-size: 0.95rem;
  }}
  
  .nav-bar-info {{
    color: #64748b;
    font-size: 0.8rem;
  }}
  
  .toc {{
    background: rgba(17, 24, 39, 0.7);
    border: 1px solid rgba(255,255,255,0.08);
    border-radius: 16px;
    padding: 2rem;
    margin-bottom: 2rem;
  }}
  
  .toc h2 {{
    color: #60a5fa;
    font-size: 1.2rem;
    margin-bottom: 1rem;
  }}
  
  .toc a {{
    color: #94a3b8;
    text-decoration: none;
    display: block;
    padding: 0.3rem 0;
    transition: color 0.2s;
  }}
  
  .toc a:hover {{
    color: #60a5fa;
  }}
  
  ::-webkit-scrollbar {{ width: 6px; }}
  ::-webkit-scrollbar-track {{ background: transparent; }}
  ::-webkit-scrollbar-thumb {{ background: rgba(255,255,255,0.1); border-radius: 3px; }}
</style>
</head>
<body>
<div class="nav-bar">
  <span class="nav-bar-title">📖 {module_id.replace('-', ' ').title()}</span>
  <span class="nav-bar-info">{total_pages} pages</span>
</div>
<div class="page-container">
""")
    
    for page_num in range(total_pages):
        page = doc[page_num]
        
        # Extract images from the page
        image_list = page.get_images(full=True)
        image_html = ""
        for img_idx, img in enumerate(image_list):
            xref = img[0]
            try:
                pix = fitz.Pixmap(doc, xref)
                if pix.n > 4:  # CMYK
                    pix = fitz.Pixmap(fitz.csRGB, pix)
                
                img_filename = f"page{page_num + 1}_img{img_idx + 1}.png"
                img_path = os.path.join(img_dir, img_filename)
                pix.save(img_path)
                image_html += f'<img src="images/{img_filename}" alt="Page {page_num + 1} Image {img_idx + 1}" loading="lazy">\n'
                pix = None
            except Exception as e:
                print(f"    Warning: Could not extract image {img_idx} from page {page_num + 1}: {e}")
        
        # Extract text blocks
        text_blocks = page.get_text("blocks")
        text_html = ""
        for block in text_blocks:
            if block[6] == 0:  # Text block
                text = block[4].strip()
                if not text:
                    continue
                # Simple heuristic: large text = heading
                block_height = block[3] - block[1]
                lines = text.split('\n')
                for line in lines:
                    line = line.strip()
                    if not line:
                        continue
                    # Escape HTML
                    line = line.replace('&', '&amp;').replace('<', '&lt;').replace('>', '&gt;')
                    text_html += f"<p>{line}</p>\n"
        
        # Combine into page div
        if text_html or image_html:
            html_parts.append(f"""
<div class="page" id="page-{page_num + 1}">
  <span class="page-number">Page {page_num + 1}</span>
  {text_html}
  {image_html}
</div>
""")
        
        if (page_num + 1) % 20 == 0:
            print(f"    Processed {page_num + 1}/{total_pages} pages...")
    
    html_parts.append("""
</div>
</body>
</html>
""")
    
    # Write HTML file
    out_path = os.path.join(out_dir, "index.html")
    with open(out_path, "w", encoding="utf-8") as f:
        f.write("\n".join(html_parts))
    
    doc.close()
    print(f"  ✅ Done! {total_pages} pages -> {out_path}")
    return out_path


def main():
    print("=" * 60)
    print("SWOOD PDF to HTML Converter")
    print("=" * 60)
    
    os.makedirs(CONTENT_DIR, exist_ok=True)
    
    for pdf_name, module_id in PDF_MAP.items():
        pdf_path = os.path.join(BASE_DIR, pdf_name)
        if os.path.exists(pdf_path):
            convert_pdf_to_html(pdf_path, module_id)
        else:
            print(f"  ⚠️ PDF not found: {pdf_name}")
    
    print("\n" + "=" * 60)
    print("All conversions complete!")
    print(f"HTML files are in: {CONTENT_DIR}")
    print("=" * 60)


if __name__ == "__main__":
    main()
