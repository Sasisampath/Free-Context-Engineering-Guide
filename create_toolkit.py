from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
root=Path(__file__).resolve().parent
src=root/'toolkit'
dst=root/'public'/'downloads'/'JazzHQ-Context-Engineering-Toolkit.zip'
with ZipFile(dst,'w',ZIP_DEFLATED) as z:
    for path in sorted(src.rglob('*.md')):
        z.write(path, 'JazzHQ-Context-Engineering-Toolkit/'+path.relative_to(src).as_posix())
with ZipFile(dst) as z:
    assert len(z.namelist())==7 and z.testzip() is None
print(dst)
