"""Export reusable original post/carousel layouts from editable JSON."""
from pathlib import Path
import json, zipfile
from PIL import Image,ImageDraw,ImageFont
import arabic_reshaper
from bidi.algorithm import get_display
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'public/layouts';OUT.mkdir(parents=True,exist_ok=True)
data=json.loads((ROOT/'content/templates.json').read_text(encoding='utf-8'))
TOKENS=json.loads((ROOT/'content/brand-tokens.json').read_text(encoding='utf-8'))
def shape(s):return get_display(arabic_reshaper.reshape(s))
def font(s,b=False):return ImageFont.truetype(str(ROOT/TOKENS['typography']['bold' if b else 'regular']),s)
def wrapped(draw,text,width,size):
    lines=[];current=''
    for word in text.split():
        candidate=(current+' '+word).strip()
        if draw.textlength(shape(candidate),font=font(size))>width and current:lines.append(current);current=word
        else:current=candidate
    if current:lines.append(current)
    return lines
def render(item,name,index=0,total=1):
    dark=index in (0,total-1);colors=TOKENS['colors'];bg=colors['background'];fg=colors['text'];muted=colors['muted']
    im=Image.new('RGB',(1080,1350),bg);d=ImageDraw.Draw(im)
    d.text((72,65),'byelberawi',font=font(37,True),fill=fg)
    d.text((1008,73),f'{index+1:02} / {total:02}',font=font(24),fill=muted,anchor='ra')
    d.line((72,140,1008,140),fill=muted,width=1)
    d.text((1008,207),shape(item['kicker']),font=font(30),fill=muted,anchor='ra')
    y=305
    for line in item['title']:
        size=96
        while d.textlength(shape(line),font=font(size,True))>936:size-=1
        d.text((1008,y),shape(line),font=font(size,True),fill=colors['accent'] if dark else fg,anchor='ra');y+=135
    d.rounded_rectangle((72,640,1008,970),radius=20,fill=colors['surface'])
    y=703
    for line in wrapped(d,item['body'],820,48):d.text((952,y),shape(line),font=font(48),fill=fg,anchor='ra');y+=75
    d.ellipse((982,1040,1002,1060),fill=colors['accent'])
    y=1035
    for line in wrapped(d,item['step'],860,37):d.text((950,y),shape(line),font=font(37),fill=muted,anchor='ra');y+=57
    d.line((72,1230,1008,1230),fill=muted,width=1)
    d.text((72,1267),'Mohammed Elberawi',font=font(26),fill=fg)
    d.text((1008,1267),shape('نفهم · نجرّب · نطوّر'),font=font(26),fill=muted,anchor='ra')
    im.save(OUT/name)
if TOKENS['typography']['arabic']!='Najwa Arabic':
    render(data['post'],'post-question.png')
    for i,item in enumerate(data['carousel']):render(item,f'carousel-{i+1:02}.png',i,len(data['carousel']))
elif not (OUT/'post-question.png').exists():raise RuntimeError('Run node scripts/render-brand-artwork.mjs first.')
with zipfile.ZipFile(ROOT/'public/downloads/post-carousel-layouts.zip','w',zipfile.ZIP_DEFLATED)as z:
    for p in OUT.glob('*.png'):z.write(p,p.name)
    z.write(ROOT/'content/templates.json','templates.json')
print('Exported one post and five carousel slides; editable JSON included.')
