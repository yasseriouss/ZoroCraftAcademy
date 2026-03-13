import os
import re
from bs4 import BeautifulSoup

BASE_DIR = r"c:\Users\Yasserious\Downloads\Swood\Manual\Manual\ZoroCraftAcademy\public\platform\content"
module_dirs = [d for d in os.listdir(BASE_DIR) if os.path.isdir(os.path.join(BASE_DIR, d))]

def count_arabic_percentage():
    total_alpha_chars = 0
    total_arabic_chars = 0
    
    # regex for arabic characters
    arabic_regex = re.compile(r'[\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]+')
    
    # regex for all alphabetical characters (ignoring spaces, numbers, punctuation)
    alpha_regex = re.compile(r'[a-zA-Z\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF]')

    for mod in module_dirs:
        ar_path = os.path.join(BASE_DIR, mod, 'content-ar.html')
        if not os.path.exists(ar_path):
            continue
            
        with open(ar_path, 'r', encoding='utf-8') as f:
            html = f.read()
            
        soup = BeautifulSoup(html, 'html.parser')
        text = soup.get_text()
        
        for char in text:
            if alpha_regex.match(char):
                total_alpha_chars += 1
                if arabic_regex.match(char):
                    total_arabic_chars += 1

    if total_alpha_chars == 0:
        return 0
        
    percentage = (total_arabic_chars / total_alpha_chars) * 100
    print(f"Total Alphabetical Characters: {total_alpha_chars}")
    print(f"Total Arabic Characters: {total_arabic_chars}")
    print(f"Percentage of Arabic Content in content-ar.html files: {percentage:.2f}%")

if __name__ == "__main__":
    count_arabic_percentage()
