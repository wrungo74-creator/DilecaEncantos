#!/usr/bin/env python3
"""Otimiza as fotografias da Dileca para o site.

Como usar:
  1. Põe as fotos originais em pastas por categoria:
       originais/penteados/   originais/maquilhagem/   originais/noivas/
  2. Corre:  python3 tools/optimizar.py
  3. As fotos ficam em img/galeria/ (largura máx. 1600 px, JPG leve).
  4. O ficheiro  config-galeria.txt  tem as linhas prontas para colar em
     js/config.js, dentro de  gallery: [ ... ].
Precisa de Pillow (pip install pillow).
"""
import os, sys
from PIL import Image, ImageOps

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ORIG = os.path.join(RAIZ, 'originais')
DEST = os.path.join(RAIZ, 'img', 'galeria')
CATS = ['penteados', 'maquilhagem', 'noivas']
MAXW = 1600
os.makedirs(DEST, exist_ok=True)
linhas = []
for cat in CATS:
    pasta = os.path.join(ORIG, cat)
    if not os.path.isdir(pasta):
        continue
    ficheiros = sorted(f for f in os.listdir(pasta) if f.lower().endswith(('.jpg', '.jpeg', '.png', '.webp')))
    for n, f in enumerate(ficheiros, 1):
        im = ImageOps.exif_transpose(Image.open(os.path.join(pasta, f))).convert('RGB')
        if im.width > MAXW:
            im = im.resize((MAXW, round(im.height * MAXW / im.width)), Image.LANCZOS)
        nome = f'{cat}-{n:02d}.jpg'
        im.save(os.path.join(DEST, nome), 'JPEG', quality=80, optimize=True, progressive=True)
        linhas.append(f"    {{ src: 'img/galeria/{nome}', cat: '{cat}', alt: '', w: {im.width}, h: {im.height} }},")
        print('ok', nome, im.size)
with open(os.path.join(RAIZ, 'config-galeria.txt'), 'w') as fh:
    fh.write('\n'.join(linhas) + '\n')
print(f'\n{len(linhas)} fotos. Cola o conteúdo de config-galeria.txt em js/config.js (gallery).')
