"""Regenerate the icon family using Pillow."""
from math import radians, sin, cos
from PIL import Image, ImageDraw
from pathlib import Path

S = 10
im = Image.new("RGBA", (100*S, 100*S))
d = ImageDraw.Draw(im)
d.rounded_rectangle((0,0,999,999), 255, "#1b1b1b", "#454543", 10)
white = "#f5f3ee"
def dot(x,y,r):
    d.ellipse(tuple(round(t*S) for t in (x-r,y-r,x+r,y+r)),fill=white)
dot(50,50,7.6)
svg = ['<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><rect x=".5" y=".5" width="99" height="99" rx="25.5" fill="#1b1b1b" stroke="#454543"/><circle cx="50" cy="50" r="7.6" fill="#f5f3ee"/><g fill="none" stroke="#f5f3ee" stroke-linecap="round" stroke-width="3.9">']
for r,span in [(15.6,15),(24.8,23),(34,29)]:
    for angle in (0,90,180,270):
        a = span if angle%180 else 39
        def pt(t):
            return (50+r*cos(radians(t)),50+r*sin(radians(t)))
        x,y=pt(angle-a)
        u,v=pt(angle+a)
        svg.append(f'<path d="M{x:.3f} {y:.3f}A{r} {r} 0 0 1 {u:.3f} {v:.3f}"/>')
        for step in range(-a*5,a*5+1):
            dot(*pt(angle+step/5),1.95)
Path("site/icon.svg").write_text("".join(svg)+"</g></svg>")
im.save("logo.ico",sizes=[(n,n) for n in (16,20,24,32,40,48,64,96,128,256)])
