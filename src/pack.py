from pathlib import Path
from zipfile import ZipFile,ZIP_DEFLATED
root=Path(__file__).resolve().parents[1]
with ZipFile(root/'TCMT-offline.zip','w',compression=ZIP_DEFLATED) as bundle:
    for name in 'index.html style.css favicon.svg bank.js art.js labs.js reporting.js sprint.js app.js docs/thu-vien-cau-hoi-va-loi-giai.pdf'.split():
        bundle.write(root/name,name)
