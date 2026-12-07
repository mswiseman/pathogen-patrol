"""Embed the reviewed English-keyed ES/FR catalogue; keeps file:// play self-contained."""
import json
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
GAME = HERE.parent / 'index.html'
catalogue = json.loads((HERE / 'translations.json').read_text())
assert all(k == k.upper() and len(v) == 2 and all(isinstance(s, str) and s for s in v)
           for k, v in catalogue.items())
block = '/* LOCALES START: generated from localization/translations.json */\n'
block += 'const TRANSLATIONS=' + json.dumps(catalogue, ensure_ascii=False, separators=(',', ':')) + ';\n'
block += '/* LOCALES END */'
html, count = re.subn(r'/\* LOCALES START:.*?/\* LOCALES END \*/', lambda _: block,
                      GAME.read_text(), count=1, flags=re.S)
assert count == 1, 'Missing translation block'
GAME.write_text(html)
print(f'Embedded {len(catalogue)} Spanish/French translations.')
