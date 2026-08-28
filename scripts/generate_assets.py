from pathlib import Path
from math import cos, pi
import shutil
import subprocess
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

VIDEOS=OUT/'videos';FRAMES=Path('.forgefit-frames');VIDEOS.mkdir(exist_ok=True)
EXERCISES={
 'squat':('AGACHAMENTO LIVRE','Pés firmes • joelhos alinhados'),'goblet':('AGACHAMENTO GOBLET','Halter junto ao peito'),
 'body_squat':('AGACHAMENTO CORPORAL','Controle o quadril e a coluna'),'legpress':('LEG PRESS','Lombar apoiada • movimento controlado'),
 'lunge':('AFUNDO','Passo estável • tronco ereto'),'rdl':('LEVANTAMENTO ROMENO','Quadril para trás • coluna neutra'),
 'hipthrust':('ELEVAÇÃO PÉLVICA','Contraia os glúteos no topo'),'bench':('SUPINO RETO','Escápulas e pés firmes'),
 'dbbench':('SUPINO COM HALTERES','Desça ao lado do peito'),'pushup':('FLEXÃO DE BRAÇO','Corpo alinhado • abdômen firme'),
 'row':('REMADA CURVADA','Puxe em direção ao abdômen'),'pulldown':('PUXADA ALTA','Peito aberto • ombros baixos'),
 'pullup':('BARRA FIXA','Suba sem usar balanço'),'press':('DESENVOLVIMENTO','Abdômen firme • carga acima da cabeça'),
 'lateral':('ELEVAÇÃO LATERAL','Braços até a linha dos ombros'),'curl':('ROSCA BÍCEPS','Cotovelos junto ao corpo'),
 'triceps':('TRÍCEPS','Estenda sem abrir os cotovelos'),'plank':('PRANCHA','Alinhe cabeça, quadril e calcanhares'),
 'crunch':('ABDOMINAL','Eleve as escápulas com controle'),'burpee':('BURPEE','Movimento fluido • aterrisse com controle'),
}

def centered(draw,y,text,f,fill=WHITE):
    box=draw.textbbox((0,0),text,font=f);draw.text(((360-(box[2]-box[0]))/2,y),text,font=f,fill=fill)

def stick(draw,t,kind):
    phase=(1-cos(t*2*pi))/2
    horizontal=kind in {'bench','dbbench','pushup','plank','crunch','hipthrust','legpress'}
    if horizontal:
        cy=350+int(phase*28);head=(75,cy-20);shoulder=(110,cy);hip=(225,cy+int(phase*8));knee=(285,cy+35-int(phase*16));foot=(325,cy+42)
        draw.ellipse((head[0]-14,head[1]-14,head[0]+14,head[1]+14),outline=WHITE,width=7)
        elbow=(172,cy-45+int(phase*60));hand=(225,cy-55+int(phase*70))
        for a,b in [(shoulder,hip),(hip,knee),(knee,foot),(shoulder,elbow),(elbow,hand)]:draw.line((*a,*b),fill=CYAN,width=10)
        draw.line((38,cy+55,337,cy+55),fill=(148,163,184,255),width=5)
    else:
        bend=int(phase*70);head=(180,220+bend);neck=(180,250+bend);hip=(180,350+bend//2);knee_l=(145,430-bend//3);knee_r=(215,430-bend//3);foot_l=(125,510);foot_r=(235,510)
        draw.ellipse((head[0]-18,head[1]-18,head[0]+18,head[1]+18),outline=WHITE,width=7)
        for a,b in [(neck,hip),(hip,knee_l),(hip,knee_r),(knee_l,foot_l),(knee_r,foot_r),(neck,(120,300-bend//3)),(neck,(240,300-bend//3))]:draw.line((*a,*b),fill=CYAN,width=10)
        if kind in {'pullup','pulldown'}:draw.line((80,170,280,170),fill=ORANGE,width=7)
        elif kind in {'press','lateral','curl','triceps','row','rdl','squat','goblet'}:draw.line((105,300-bend//3,255,300-bend//3),fill=ORANGE,width=7)
    draw.line((35,535,325,535),fill=(30,51,75,255),width=4)

def generate_video(key,title,cue):
    folder=FRAMES/key;folder.mkdir(parents=True,exist_ok=True)
    for i in range(36):
        im=Image.new('RGBA',(360,640),BG);d=ImageDraw.Draw(im)
        d.rounded_rectangle((18,18,342,84),radius=18,fill=(13,26,44,255),outline=(30,51,75,255),width=2)
        centered(d,30,'FORGEFIT',font(22,True),CYAN);stick(d,i/36,key)
        centered(d,555,title,font(16,True));centered(d,584,cue,font(10),(148,163,184,255))
        d.rounded_rectangle((35,615,325,621),radius=3,fill=(30,51,75,255));d.rounded_rectangle((35,615,35+int(290*(i+1)/36),621),radius=3,fill=ORANGE)
        im.convert('RGB').save(folder/f'{i:03d}.jpg',quality=88)
    subprocess.run(['ffmpeg','-y','-loglevel','error','-framerate','18','-i',str(folder/'%03d.jpg'),'-c:v','libx264','-profile:v','baseline','-pix_fmt','yuv420p','-movflags','+faststart',str(VIDEOS/f'{key}.mp4')],check=True)

if shutil.which('ffmpeg'):
    for key,(title,cue) in EXERCISES.items():generate_video(key,title,cue)
    shutil.rmtree(FRAMES,ignore_errors=True)
    print(f'FORGEFIT mini-videos generated: {len(EXERCISES)}')
else:
    print('ffmpeg ausente; mini-videos não foram gerados')
