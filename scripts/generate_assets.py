from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

OUT=Path('assets');OUT.mkdir(exist_ok=True)
BG=(7,17,31,255);CYAN=(34,211,238,255);WHITE=(248,250,252,255);ORANGE=(249,115,22,255)

def font(size,bold=False):
    candidates=['/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf' if bold else '/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf','/usr/share/fonts/truetype/liberation2/LiberationSans-Bold.ttf']
    for p in candidates:
        if Path(p).exists(): return ImageFont.truetype(p,size)
    return ImageFont.load_default()

def logo(size,with_text=False):
    im=Image.new('RGBA',(size,size),BG);d=ImageDraw.Draw(im)
    cx=size//2
    # flame/anvil inspired F mark
    d.rounded_rectangle((size*.25,size*.23,size*.75,size*.77),radius=int(size*.12),outline=CYAN,width=max(4,size//45))
    d.line((size*.37,size*.63,size*.37,size*.35,size*.64,size*.35),fill=CYAN,width=max(8,size//22))
    d.line((size*.37,size*.49,size*.59,size*.49),fill=CYAN,width=max(8,size//22))
    d.line((size*.22,size*.70,size*.78,size*.70),fill=ORANGE,width=max(5,size//40))
    if with_text:
        f=font(int(size*.09),True);txt='FORGEFIT';box=d.textbbox((0,0),txt,font=f);d.text((cx-(box[2]-box[0])/2,size*.82),txt,font=f,fill=WHITE)
    return im

logo(1024).save(OUT/'forgefit-icon.png')
logo(1024).save(OUT/'forgefit-foreground.png')
canvas=Image.new('RGBA',(1284,2778),BG);mark=logo(780,True);canvas.alpha_composite(mark,((1284-780)//2,(2778-780)//2));canvas.save(OUT/'forgefit-splash.png')
print('FORGEFIT assets generated')
