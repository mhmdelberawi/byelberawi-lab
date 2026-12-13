"""Validate, package and optionally install the four original local skills."""
from pathlib import Path
import subprocess, sys, zipfile, shutil
ROOT = Path(__file__).resolve().parents[1]
HOME = Path.home() / '.codex' / 'skills'
names = ['create-question-led-content','build-whatsapp-leadflow','audit-campaign-funnel','prioritize-business-automation']
shorts = ['Write useful original question-led Egyptian content','Save enquiries before preparing WhatsApp drafts','Validate campaign stages and calculate funnel metrics','Choose a suitable first business automation trial']
prompts = ['turn this audience question into an original Egyptian Arabic answer and choose a suitable content format.','build a lead form that confirms persistent storage before preparing a WhatsApp draft.','check this campaign cohort and calculate its conversion and cost metrics.','assess this recurring task and propose a bounded automation trial.']
downloads=ROOT/'public'/'downloads'; downloads.mkdir(parents=True,exist_ok=True)
for name,short,prompt in zip(names,shorts,prompts):
    folder=ROOT/'skills'/name
    (folder/'agents'/'openai.yaml').write_text('interface:\n  display_name: "'+name.replace('-',' ').title()+'"\n  short_description: "'+short+'"\n  default_prompt: "Use $'+name+' to '+prompt+'"\n',encoding='utf-8')
    subprocess.run([sys.executable,str(HOME/'.system/skill-creator/scripts/quick_validate.py'),str(folder)],check=True)
    with zipfile.ZipFile(downloads/(name+'.zip'),'w',zipfile.ZIP_DEFLATED) as archive:
        for file in folder.rglob('*'):
            if file.is_file(): archive.write(file,file.relative_to(folder.parent))
    if '--install' in sys.argv:
        target=HOME/name
        if target.exists():
            print('Existing local skill left unchanged:',name)
        else:
            shutil.copytree(folder,target)
            print('Installed:',name)
