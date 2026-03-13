import os
import time
from bs4 import BeautifulSoup
from deep_translator import GoogleTranslator

# The base directory containing the module folders
BASE_DIR = r"c:\Users\Yasserious\Downloads\Swood\Manual\Manual\ZoroCraftAcademy\public\platform\content"

# Find all content.html files in the subdirectories
module_dirs = [d for d in os.listdir(BASE_DIR) if os.path.isdir(os.path.join(BASE_DIR, d))]

# Initialize the translator
translator = GoogleTranslator(source='en', target='ar')

# Skip directories that are already formatted or translated safely
SKIP_DIRS = ['swood-design']

for mod in module_dirs:
    if mod in SKIP_DIRS:
        print(f"Skipping module: {mod} (Already processed)")
        continue
        
    html_path = os.path.join(BASE_DIR, mod, 'content.html')
    out_path = os.path.join(BASE_DIR, mod, 'content-ar.html')
    
    if not os.path.exists(html_path):
        continue
        
    print(f"\nProcessing module: {mod}")
    print(f"Reading {html_path}...")
    
    with open(html_path, 'r', encoding='utf-8') as f:
        html_content = f.read()
        
    soup = BeautifulSoup(html_content, 'html.parser')
    
    # Clean up fragmented heading/paragraph tags before translation
    for toc_row in soup.find_all("p", class_="toc-row"):
        toc_row.decompose()
        
    for h2 in soup.find_all("h2"):
        if h2.get_text(strip=True).lower() in ["table of content", "table of exercises"]:
            h2.decompose()

    for section in soup.find_all("section", class_="manual-page"):
        if not section.get_text(strip=True) and not section.find("img"):
            section.decompose()

    for tag_name in ["h1", "h2", "h3", "h4", "h5", "h6"]:
        headings = soup.find_all(tag_name)
        for i in range(len(headings) - 1, 0, -1):
            curr = headings[i]
            prev = headings[i-1]
            if prev.next_sibling == curr or (prev.next_sibling and prev.next_sibling.name is None and prev.next_sibling.text.strip() == "" and prev.next_sibling.next_sibling == curr):
                prev.string = f"{prev.get_text(strip=True)} {curr.get_text(strip=True)}"
                curr.decompose()

    paragraphs = soup.find_all("p")
    for i in range(len(paragraphs) - 1, 0, -1):
        curr = paragraphs[i]
        prev = paragraphs[i-1]
        if prev.next_sibling == curr or (prev.next_sibling and prev.next_sibling.name is None and prev.next_sibling.text.strip() == "" and prev.next_sibling.next_sibling == curr):
            prev_text = prev.get_text(strip=True)
            if prev_text and prev_text[-1] not in ['.', '!', '?', ':', ';']:
                prev.string = f"{prev_text} {curr.get_text(strip=True)}"
                curr.decompose()

    # Find standalone text nodes to translate
    text_nodes_to_translate = []
    
    for text_node in soup.find_all(string=True):
        if text_node.parent.name in ['script', 'style', 'head', 'meta', 'link', 'style']:
            continue
            
        text = str(text_node).strip()
        if text and len(text) > 1 and not text.isnumeric():
            text_nodes_to_translate.append(text_node)
            
    total_elements = len(text_nodes_to_translate)
    print(f"Found {total_elements} valid text nodes to translate.")
    if total_elements == 0:
        continue
        
    elements_translated = 0
    
    # Since we are using an unauthenticated free translator endpoint, 
    # we translate in small safe batches using single items or small lists.
    # GoogleTranslator handles <5000 chars and lists perfectly.
    
    BATCH_SIZE = 50 
    for i in range(0, total_elements, BATCH_SIZE):
        batch_nodes = text_nodes_to_translate[i:i+BATCH_SIZE]
        batch_texts = [str(node).strip() for node in batch_nodes]
        
        try:
            translated_texts = translator.translate_batch(batch_texts)
            for j, t_text in enumerate(translated_texts):
                if t_text:
                    batch_nodes[j].replace_with(t_text)
                    elements_translated += 1
            print(f"  ...processed batch {min(i+BATCH_SIZE, total_elements)}/{total_elements}")
            time.sleep(1) # Small sleep to respect rate limits
        except Exception as e:
            print(f"  [!] Failed to translate batch starting at {i}: {e}. Falling back to 1-by-1...")
            for node in batch_nodes:
                try:
                    res = translator.translate(str(node).strip())
                    if res:
                        node.replace_with(res)
                        elements_translated += 1
                    time.sleep(0.5)
                except Exception as ex2:
                    print(f"   [!] Sub-item fail: {ex2}")
            
    print(f"Finished {mod}: Successfully translated {elements_translated} segments.")
    print(f"Saving to {out_path}...")
    
    with open(out_path, 'w', encoding='utf-8') as f:
        f.write(str(soup))
        
print("\nAll modules translated successfully!")
