"""Reuse one corrected-name outro, preserving measured caption timings."""
from pathlib import Path
import json,subprocess,shutil,os
ROOT=Path(__file__).resolve().parents[1];OUT=ROOT/'artifacts/videos'
FF=os.environ.get('FFMPEG',str(Path.home()/'.codex/skills/arabic-voiceover-auto/bin/ffmpeg.exe'))
outro=json.loads((ROOT/'content/videos/outro-correction.words.json').read_text(encoding='utf-8'))
applied={}
for slug in ['markitdown','playwright','n8n']:
    wordfile=ROOT/'content/videos'/f'{slug}.words.json'
    transcript=json.loads(wordfile.read_text(encoding='utf-8'))
    if not (OUT/f'{slug}.original.mp3').exists():shutil.copy2(OUT/f'{slug}.mp3',OUT/f'{slug}.original.mp3')
    original_words=OUT/f'{slug}.original.words.json'
    if not original_words.exists():original_words.write_text(json.dumps(transcript,ensure_ascii=False),encoding='utf-8')
    transcript=json.loads(original_words.read_text(encoding='utf-8'))
    # The final sentence begins at the actually transcribed word "أنا".
    index=max(i for i,w in enumerate(transcript['words']) if w['text']=='أنا')
    cut=transcript['words'][index]['start']
    words=transcript['words'][:index]+[{**w,'start':round(cut+w['start'],3),'end':round(cut+w['end'],3)}for w in outro['words']]
    subprocess.run([FF,'-y','-loglevel','error','-i',str(OUT/f'{slug}.original.mp3'),'-i',str(OUT/'outro-corrected.mp3'),'-filter_complex',f'[0:a]atrim=0:{cut},asetpts=PTS-STARTPTS[a0];[1:a]asetpts=PTS-STARTPTS[a1];[a0][a1]concat=n=2:v=0:a=1[out]','-map','[out]','-c:a','libmp3lame','-q:a','2',str(OUT/f'{slug}.mp3')],check=True)
    wordfile.write_text(json.dumps({'words':words,'text':' '.join(w['text']for w in words)},ensure_ascii=False,indent=2),encoding='utf-8')
    applied[slug]={'cutAtMeasuredSeconds':cut,'correctedOutro':'أنا محمد البراوي، وبجرّب التقنية عشان نخلي شغلك أبسط.','sourceAudioKeptLocally':True}
(ROOT/'content/videos/outro-correction.json').write_text(json.dumps({'sharedOutro':True,'generationId':'vJwTtVtKx8lNQXCI4V5x','nodeId':'egXZX6N2ch5Py6qJrLnm','sessionId':'Hw9sBzJVtQWyYNq1nh6n','edits':applied},ensure_ascii=False,indent=2),encoding='utf-8')
print('Reused one corrected surname outro in three narrations; measured timings updated.')
