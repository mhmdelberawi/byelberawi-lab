"""Prepare the user-supplied Najwa webfont for this site, not redistribution."""
from pathlib import Path
import shutil
ROOT=Path(__file__).resolve().parents[1]
source=ROOT/'artifacts/fonts/najwa/Najwa_Arabic_Regular.woff2'
target=ROOT/'public/fonts';target.mkdir(exist_ok=True)
shutil.copy2(source,target/source.name)
print('Prepared user-supplied Najwa Arabic webfont. Font binaries are excluded from Git and download packs.')
