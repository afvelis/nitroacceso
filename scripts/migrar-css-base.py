#!/usr/bin/env python3
"""Migra inline CSS a css/base.css + css/componentes.css para las páginas listadas.
Cada página recibe:
  1. <link rel="stylesheet" href="css/base.css">
  2. <link rel="stylesheet" href="css/componentes.css">
  3. Un bloque <style> con solo reglas específicas de la página.
El hash CSP se calcula sobre bytes crudos del bloque <style> completo."""

import re, os, sys, hashlib, base64

RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

# Reglas específicas para cada página (las que NO están en base.css ni componentes.css)
PAGINAS_CSS = {
    'cortesia': [
        '.contenedor{max-width:760px;margin:20px auto;padding:0 16px}',
        '.aviso-grande{font-size:16px;line-height:1.55;padding:16px}',
        '.dato{margin-bottom:8px}',
        '.dato strong{color:var(--suave);font-size:14px;display:block}',
        '.dato span{font-size:17px}',
        '.pill-morado{background:rgba(186,104,255,.18);color:#c68cff}',
        '.qr-box{background:white;border-radius:14px;padding:14px;display:inline-block;margin:12px 0}',
        '.qr-box img{width:240px;height:240px;display:block}',
        '.qr-box .qr-texto{color:#0b1220;font-weight:700;text-align:center;margin-top:8px;font-family:ui-monospace,Menlo,Consolas,monospace}',
        '.nombres{margin-top:10px;padding-left:20px;color:var(--suave);font-size:15px}',
        '.link-box{background:#0d1626;border:1px solid var(--borde);border-radius:10px;padding:10px;font-size:14px;word-break:break-all;color:var(--suave);margin-bottom:10px}',
        '.culminado{text-align:center;padding:10px 0}',
        '.culminado .icono{font-size:56px;display:block;margin-bottom:6px}',
        '.culminado .gracias{font-size:22px;font-weight:800;color:var(--acento);margin:14px 0 10px;line-height:1.3}',
        '.culminado p{font-size:17px;color:var(--texto);margin-bottom:10px;line-height:1.55}',
        '.instagram-btn{display:inline-block;margin-top:18px;padding:14px 22px;border-radius:12px;background:linear-gradient(135deg,#fd5949,#d6249f,#285AEB);color:#fff;text-decoration:none;font-weight:700;font-size:17px;box-shadow:0 6px 18px rgba(214,36,159,.35)}',
        '.premiacion{text-align:center;padding:10px 0}',
        '.premiacion .icono-premio{font-size:64px;display:block;margin-bottom:4px}',
        '.premiacion .gracias-premio{font-size:24px;font-weight:800;color:var(--aviso);margin:14px 0 8px;line-height:1.3}',
        '.premiacion .concurso{font-size:18px;color:var(--texto);margin-bottom:10px;font-weight:600}',
        '.premiacion .detalle-cupones{background:rgba(255,211,61,.10);border:1px solid var(--aviso);border-radius:12px;padding:14px;margin:16px 0;color:var(--texto);font-size:16px;line-height:1.55;text-align:left}',
    ],
    'dashboard': [
        /* dashboard has specific styles - to be filled */
    ],
    'estadisticas': [
        /* estadisticas has specific styles - to be filled */
    ],
    'reclamos': [
        /* reclamos has specific styles - to be filled */
    ],
}

def procesar(nombre, css_reglas):
    ruta = os.path.join(RAIZ, nombre + '.html')
    with open(ruta, 'rb') as f:
        crudo = f.read()
    
    html = crudo.decode('utf-8')
    reglas_texto = '\n'.join(css_reglas) if css_reglas else ''
    nuevo_style = f'<style>\n{reglas_texto}\n</style>'
    
    # Insertar links CSS
    if 'css/base.css' not in html:
        html = re.sub(r'(</title>)', r'\1\n<link rel="stylesheet" href="css/base.css">\n<link rel="stylesheet" href="css/componentes.css">', html, count=1)
    
    # Reemplazar bloque style
    html = re.sub(r'<style\b[^>]*>.*?</style>', nuevo_style, html, count=1, flags=re.S)
    
    # Calcular hash correcto sobre bytes crudos
    hash_hex = base64.b64encode(hashlib.sha256(nuevo_style.encode('utf-8')).digest()).decode()
    
    # Actualizar CSP
    html = re.sub(
        r"(style-src\s+'self'\s+'sha256-[\w+/=-]+')",
        f"style-src 'self' 'sha256-{hash_hex}'",
        html
    )
    
    with open(ruta, 'wb') as f:
        f.write(html.encode('utf-8'))
    
    print(f'{nombre}: sha256-{hash_hex} ({len(css_reglas)} reglas)')

if __name__ == '__main__':
    for p, css in PAGINAS_CSS.items():
        procesar(p, css)
    print('Listo.')