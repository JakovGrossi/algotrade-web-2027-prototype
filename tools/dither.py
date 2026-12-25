"""Masks of whole cells, thinning out downwards: --dither-step for the podium, --dither-edge for photos that
come in. Written into css/site.css, as browsers refuse mask files when the page is opened from a folder. Needs Pillow and NumPy."""
import base64, io, re
from pathlib import Path
import numpy as np
from PIL import Image
sheet = Path(__file__).resolve().parent.parent / 'css' / 'site.css'
b = np.array([[0]])
for _ in range(3): b = np.block([[4 * b, 4 * b + 2], [4 * b + 3, 4 * b + 1]])
def save(name, density):
    rows = len(density); on = (np.tile(b, (rows // 8 + 1, 1))[:rows] + .5) / 64 < density[:, None]
    out = io.BytesIO(); Image.fromarray(np.dstack([np.full((rows, 8, 3), 255), on * 255]).astype('uint8'), 'RGBA').save(out, 'PNG', optimize=True)
    css = sheet.read_text(encoding='utf8'); line = f'--{name}: url(data:image/png;base64,{base64.b64encode(out.getvalue()).decode()});'
    sheet.write_text(re.sub(rf'--{name}: url\([^)]*\);', lambda _: line, css), encoding='utf8', newline='\n')
t = np.linspace(0, 1, 96)
save('dither-step', np.r_[np.ones(3), 0.1 + 0.8 * (1 - t) ** 1.3])
save('dither-edge', np.linspace(1, 0, 40))
