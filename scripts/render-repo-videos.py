"""Render original portrait explainers using measured speech timestamps.

Requires Pillow, arabic-reshaper, python-bidi and an FFmpeg executable.
No paid API calls. Source audio must already exist in artifacts/videos/.
English subtitle blocks map to measured spoken sentences, never word-count timing.
"""
from pathlib import Path
import json, re, math, subprocess, os, textwrap, argparse
from PIL import Image, ImageDraw, ImageFont
import arabic_reshaper
from bidi.algorithm import get_display
ROOT=Path(__file__).resolve().parents[1]
OUT=ROOT/'artifacts/videos'; OUT.mkdir(parents=True,exist_ok=True)
FF=Path(os.environ.get('FFMPEG',str(Path.home()/'.codex/skills/arabic-voiceover-auto/bin/ffmpeg.exe')))
W,H=1080,1920
TOKENS=json.loads((ROOT/'content/brand-tokens.json').read_text(encoding='utf-8'))
COLORS=TOKENS['colors']
PAPER=COLORS['background']; GREEN=COLORS['text']; ACCENT=COLORS['accent']; MUTED=COLORS['muted']; LINE=COLORS['border']; WHITE=COLORS['text']
def font(size,bold=False): return ImageFont.truetype(str(ROOT/TOKENS['typography']['bold' if bold else 'regular']),size)
def shape(text): return get_display(arabic_reshaper.reshape(text))
def draw_text(draw,text,xy,size=44,fill=GREEN,rtl=True,bold=False,anchor=None):
    draw.text(xy,shape(text) if rtl else text,font=font(size,bold),fill=fill,anchor=anchor or ('ra' if rtl else 'la'))
def sentence_timings(words):
    result=[]; chunk=[]
    for word in words:
        chunk.append(word)
        if re.search(r'[.?!؟]$',word['text']):
            result.append({'start':chunk[0]['start'],'end':chunk[-1]['end'],'ar':' '.join(w['text'] for w in chunk)})
            chunk=[]
    if chunk: result.append({'start':chunk[0]['start'],'end':chunk[-1]['end'],'ar':' '.join(w['text'] for w in chunk)})
    return result
def stamp(value,ass=False):
    centis=round(value*100); h=centis//360000; m=centis//6000%60; s=centis//100%60; c=centis%100
    return f'{h}:{m:02}:{s:02}.{c:02}' if ass else f'{h:02}:{m:02}:{s:02},{c*10:03}'
def artwork(item,scene,index):
    dark=index in (0,5); bg=PAPER; fg=WHITE; muted=MUTED
    image=Image.new('RGB',(W,H),bg); d=ImageDraw.Draw(image)
    d.line((72,161,1008,161),fill=LINE,width=2)
    draw_text(d,'byelberawi',(76,78),43,fg,False,True)
    draw_text(d,f'{index+1:02} / 06',(1008,90),25,muted,False,anchor='ra')
    draw_text(d,scene['kicker'],(1008,236),32,muted)
    y=338
    for line in scene['title']:
        latin=bool(re.match(r'^[A-Za-z0-9]+$',line)); size=105 if len(line)<15 else 88
        while d.textlength(shape(line) if not latin else line,font=font(size,True))>936:size-=1
        draw_text(d,line,(1008,y),size,ACCENT if index in (0,2,5) else fg,not latin,True,'ra'); y+=140
    d.rounded_rectangle((76,700,1004,1170),radius=26,fill=COLORS['surface'],outline=LINE,width=2)
    draw_text(d,'شرح توضيحي',(954,738),27,MUTED if not dark else muted)
    # Three original workflow panels, diagram mirrors Arabic reading order.
    for j,label in enumerate(scene['diagram']):
        x=739-j*296
        d.rounded_rectangle((x,864,x+218,1016),radius=16,fill=PAPER,outline=ACCENT if j==1 else LINE,width=3 if j==1 else 1)
        display=shape(label); size=34
        while d.textlength(display,font=font(size,True))>193:size-=1
        d.text((x+109,925),display,font=font(size,True),fill=GREEN if not dark else WHITE,anchor='mm')
        if j<2:
            d.line((x-22,940,x-60,940),fill=ACCENT,width=4)
            d.line((x-60,940,x-48,928),fill=ACCENT,width=4)
            d.line((x-60,940,x-48,952),fill=ACCENT,width=4)
    note=scene['note']; size=40
    while d.textlength(shape(note),font=font(size))>920:size-=1
    draw_text(d,note,(1008,1230),size,fg)
    # Reserved 1380–1690 for English subtitles. No lower platform UI overlap.
    d.line((76,1740,1004,1740),fill=LINE,width=2)
    draw_text(d,item['repo'],(76,1775),30,fg,False,True)
    draw_text(d,'GitHub / useful repos',(76,1820),24,muted,False)
    draw_text(d,'Mohammed Elberawi',(1004,1820),26,muted,False,anchor='ra')
    return image
def run(cmd):subprocess.run([str(x) for x in cmd],check=True,stdout=subprocess.DEVNULL)
def render(item,stills_only=False):
    slug=item['slug']; source=json.loads((ROOT/'content/videos'/f'{slug}.words.json').read_text(encoding='utf-8'))
    sentences=sentence_timings(source['words'])
    if len(sentences)!=len(item['english']):raise ValueError(f'{slug}: {len(sentences)} timed sentences vs {len(item["english"])} translations')
    for sentence,en in zip(sentences,item['english']):sentence['en']=en
    final_end=max(source['words'][-1]['end'],sentences[-1]['end'])+0.8
    folder=OUT/slug;folder.mkdir(exist_ok=True)
    for i,s in enumerate(item['scenes']):
        if TOKENS['typography']['arabic']=='Najwa Arabic':
            if not (folder/f'scene-{i}.png').exists():raise RuntimeError('Run node scripts/render-brand-artwork.mjs first for connected Arabic shaping.')
        else:artwork(item,s,i).save(folder/f'scene-{i}.png')
    if stills_only:return
    ass='[Script Info]\nScriptType: v4.00+\nPlayResX: 1080\nPlayResY: 1920\nWrapStyle: 2\n\n[V4+ Styles]\nFormat: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding\nStyle: English,Arial,40,&H00D5E9F5,&H00D5E9F5,&H00101010,&H00101010,0,0,0,0,100,100,0,0,3,16,0,2,105,105,245,1\n\n[Events]\nFormat: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text\n'
    srt=''
    for i,s in enumerate(sentences):
        lines=textwrap.wrap(s['en'],width=43); text='\\N'.join(lines)
        ass+=f'Dialogue: 0,{stamp(s["start"],True)},{stamp(s["end"],True)},English,,0,0,0,,{text}\n'
        srt+=f'{i+1}\n{stamp(s["start"])} --> {stamp(s["end"])}\n'+ '\n'.join(lines)+'\n\n'
    (folder/'captions.ass').write_text(ass,encoding='utf-8');(OUT/f'{slug}.en.srt').write_text(srt,encoding='utf-8')
    segments=[]
    for i,scene in enumerate(item['scenes']):
        start=sentences[scene['sentence']]['start'] if i else 0
        end=sentences[item['scenes'][i+1]['sentence']]['start'] if i<len(item['scenes'])-1 else final_end
        duration=end-start;frames=math.ceil(duration*25)
        filename=folder/f'segment-{i}.mp4';segments.append(filename)
        run([FF,'-y','-loglevel','error','-loop','1','-i',folder/f'scene-{i}.png','-vf',f"zoompan=z='min(zoom+0.000025,1.015)':x='iw/2-iw/zoom/2':y='ih/2-ih/zoom/2':d={frames}:s=1080x1920:fps=25",'-t',str(duration),'-c:v','libx264','-preset','veryfast','-crf','21','-pix_fmt','yuv420p',filename])
    (folder/'concat.txt').write_text(''.join("file '"+p.name+"'\n" for p in segments),encoding='utf-8')
    run([FF,'-y','-loglevel','error','-f','concat','-safe','0','-i',folder/'concat.txt','-i',OUT/f'{slug}.mp3','-vf',f"ass=artifacts/videos/{slug}/captions.ass",'-af','loudnorm=I=-16:TP=-1.5:LRA=11,apad','-t',str(final_end),'-c:v','libx264','-preset','veryfast','-crf','20','-c:a','aac','-b:a','192k','-movflags','+faststart',OUT/f'{slug}.mp4'])
    manifest={'slug':slug,'repo':item['repo'],'duration':final_end,'voice':'Sattar - Warm Egyptian explainer','voiceId':'Y65Dz2XsznJl6gZHkXPi','model':'eleven_v4','flowId':'MUgg5Vuzxfx7hBLEHrCl','captionTiming':'eleven_scribe_v1 actual word timestamps grouped by spoken sentence','visuals':'original workflow illustrations; not recordings of third-party software','portraitUsed':False,'audio':f'artifacts/videos/{slug}.mp3','video':f'artifacts/videos/{slug}.mp4','englishSubtitles':f'artifacts/videos/{slug}.en.srt','sentences':sentences}
    (ROOT/'content/videos'/f'{slug}.manifest.json').write_text(json.dumps(manifest,ensure_ascii=False,indent=2),encoding='utf-8')
    print(f'Rendered {slug}: {final_end:.2f}s',flush=True)
if __name__=='__main__':
    parser=argparse.ArgumentParser();parser.add_argument('--stills-only',action='store_true');parser.add_argument('--slug');args=parser.parse_args()
    for item in json.loads((ROOT/'content/videos/series.json').read_text(encoding='utf-8')):
        if not args.slug or args.slug==item['slug']:render(item,args.stills_only)
