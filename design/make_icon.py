import math, sys
FONTS = '/home/user/punch-cards/node_modules/@fontsource'
def star(cx, cy, R, r, n=5, rot=-90):
    return ' '.join(f"{cx+(R if k%2==0 else r)*math.cos(math.radians(rot+k*180/n)):.1f},{cy+(R if k%2==0 else r)*math.sin(math.radians(rot+k*180/n)):.1f}" for k in range(2*n))

def icon(white=False, shadow=True, font='DynaPuff', weight=700, text_fill='#FF4F93', text_edge='#D8326F', star_top='#FFB04A', star_bot='#FF7A2E',
         star_edge='#E85F1C', bg='#FFC6DD', scale=1.0, size=124, with_text=True, with_bg=True):
    s = scale
    # whole design is drawn for a 512 box, then scaled around the center (for maskable / favicon)
    cx, sy = 256, (186 if with_text else 262)
    R, r = (112, 59) if with_text else (160, 84)
    P = star(cx, sy, R, r)
    sw_edge, sw_fill = (52, 36) if with_text else (72, 50)
    txt = ''
    if with_text and white:
        t = f'x="256" y="420" text-anchor="middle" font-family="{font}" font-weight="{weight}" font-size="{size}" letter-spacing="-1"'
        # White letters, no colored outline; optionally a soft shadow so they lift off the pink.
        txt = (f'''
    <text {t} fill="#000" opacity=".16" transform="translate(0 6)" filter="url(#blur)">Punchi</text>''' if shadow else '') + f'''
    <text {t} fill="#fff">Punchi</text>'''
    elif with_text:
        t = f'x="256" y="420" text-anchor="middle" font-family="{font}" font-weight="{weight}" font-size="{size}" letter-spacing="-2"'
        # Bubble letters = the word drawn 3 times: thick dark outline, white "puff", then the color on top.
        txt = f'''
    <text {t} fill="{text_edge}" stroke="{text_edge}" stroke-width="34" stroke-linejoin="round" transform="translate(0 7)" opacity=".35">Punchi</text>
    <text {t} fill="{text_edge}" stroke="{text_edge}" stroke-width="34" stroke-linejoin="round">Punchi</text>
    <text {t} fill="#fff" stroke="#fff" stroke-width="18" stroke-linejoin="round">Punchi</text>
    <text {t} fill="{text_fill}">Punchi</text>'''
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{star_top}"/><stop offset="1" stop-color="{star_bot}"/></linearGradient>
    <filter id="blur" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="4"/></filter></defs>
  {f'<rect width="512" height="512" fill="{bg}"/>' if with_bg else ''}
  <g transform="translate(256 256) scale({s}) translate(-256 -256)">
    <polygon points="{star(cx, sy+10, R, r)}" fill="{star_edge}" fill-opacity=".3" stroke="{star_edge}" stroke-opacity=".3" stroke-width="{sw_edge}" stroke-linejoin="round"/>
    <polygon points="{P}" fill="{star_edge}" stroke="{star_edge}" stroke-width="{sw_edge}" stroke-linejoin="round"/>
    <polygon points="{P}" fill="url(#g)" stroke="url(#g)" stroke-width="{sw_fill}" stroke-linejoin="round"/>{txt}
  </g>
</svg>'''

def fontface():
    return ''.join(f"@font-face{{font-family:'{fam}';font-weight:{w};src:url('file://{FONTS}/{pkg}/files/{pkg}-latin-{w}-normal.woff2')}}"
                   for fam, pkg, w in [('DynaPuff','dynapuff',700),('DynaPuff','dynapuff',600),('Sniglet','sniglet',800),('Chewy','chewy',400)])
