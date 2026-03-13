import os
from bs4 import BeautifulSoup
import re

def enhance_html(file_path):
    print(f"Enhancing {file_path}")
    with open(file_path, "r", encoding="utf-8") as f:
        html_content = f.read()

    soup = BeautifulSoup(html_content, "html.parser")

    # 1. Remove TOC pages (pages with many toc-row elements)
    # Actually, we can just remove all <p class="toc-row"> and any "Table of content" headers
    for toc_row in soup.find_all("p", class_="toc-row"):
        toc_row.decompose()
        
    for h2 in soup.find_all("h2"):
        if h2.get_text(strip=True).lower() in ["table of content", "table of exercises"]:
            # remove this header
            h2.decompose()

    # If a section is now empty (or only has whitespace), remove it
    for section in soup.find_all("section", class_="manual-page"):
        if not section.get_text(strip=True) and not section.find("img"):
            section.decompose()

    # 2. Merge consecutive identical heading tags
    for tag_name in ["h1", "h2", "h3", "h4", "h5", "h6"]:
        headings = soup.find_all(tag_name)
        for i in range(len(headings) - 1, 0, -1):
            curr = headings[i]
            prev = headings[i-1]
            
            # If they are siblings directly next to each other
            if prev.next_sibling == curr or (prev.next_sibling and prev.next_sibling.name is None and prev.next_sibling.text.strip() == "" and prev.next_sibling.next_sibling == curr):
                # Merge curr into prev
                prev.string = f"{prev.get_text(strip=True)} {curr.get_text(strip=True)}"
                curr.decompose()

    # 3. Merge fragmented paragraphs
    # Iteratively find paragraphs and merge if they are siblings and shouldn't be separated
    paragraphs = soup.find_all("p")
    for i in range(len(paragraphs) - 1, 0, -1):
        curr = paragraphs[i]
        prev = paragraphs[i-1]
        
        # Check if they are siblings
        if prev.next_sibling == curr or (prev.next_sibling and prev.next_sibling.name is None and prev.next_sibling.text.strip() == "" and prev.next_sibling.next_sibling == curr):
            prev_text = prev.get_text(strip=True)
            if prev_text and prev_text[-1] not in ['.', '!', '?', ':', ';']:
                # Merge
                prev.string = f"{prev_text} {curr.get_text(strip=True)}"
                curr.decompose()

    with open(file_path, "w", encoding="utf-8") as f:
        f.write(str(soup))
    print(f"Done enhancing {file_path}")

if __name__ == "__main__":
    base_dir = r"c:\Users\Yasserious\Downloads\Swood\Manual\Manual\ZoroCraftAcademy\public\platform\content\swood-design"
    enhance_html(os.path.join(base_dir, "content.html"))
    ar_path = os.path.join(base_dir, "content-ar.html")
    if os.path.exists(ar_path):
        enhance_html(ar_path)

