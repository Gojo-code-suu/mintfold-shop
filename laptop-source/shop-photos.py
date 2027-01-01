# The five pictures on each product's Payhip page, made into small files for the site.
#   python3 laptop-source/shop-photos.py <folder with Mintfold-<Key>-Edition-9-Shop-1.jpg to -5.jpg>
# Prints the colour behind each first picture, for shots in mintfold-shop-build.js. Needs Pillow 11.3 or newer.
import re, sys
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path
from PIL import Image
out = Path(__file__).parent.parent / 'img' / 'shop'

def make(f):
    key, n = re.match(r'Mintfold-(.+)-Edition-\d+-Shop-(\d)', f.name).groups()
    im = Image.open(f).convert('RGB')
    for end, w in (('-small', 480), ('', 900), ('-large', 1440)):
        im.resize((w, w), Image.LANCZOS).save(out / f'{key}-{n}{end}.avif', quality=58, speed=5)
    im.resize((900, 900), Image.LANCZOS).save(out / f'{key}-{n}.webp', quality=78, method=5)
    return key, n, '#%02x%02x%02x' % im.getpixel((1420, 20)), '#%02x%02x%02x' % im.getpixel((20, 1420))

if __name__ == '__main__':
    out.mkdir(exist_ok=True)
    with ProcessPoolExecutor() as pool:
        for key, n, a, b in pool.map(make, sorted(Path(sys.argv[1]).glob('*-Shop-*.jpg'))):
            if n == '1': print(key, a, b)
