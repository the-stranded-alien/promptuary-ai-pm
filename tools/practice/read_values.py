"""Reads the finished sheets: stops at an error, and writes the results that the tests compare with the lessons."""
import json, sys
from pathlib import Path
from openpyxl import load_workbook
here = Path(__file__).parent; out = {}; bad = []
for f in sorted((here.parent.parent / 'site/files').glob('*.xlsx')):
    wb = load_workbook(f, data_only=True)
    for ws in wb:
        for row in ws.iter_rows():
            for c in row:
                if isinstance(c.value, str) and c.value.startswith('#'): bad.append(f'{f.name} {ws.title} {c.coordinate} {c.value}')
        if ws.title in ('Baseline', 'Backlog', 'Taxonomy', 'Judge', 'Pass rate', 'Compare', 'Cost sheet', 'Weeks'):
            out[f'{f.stem}/{ws.title}'] = [[round(v, 6) if isinstance(v, float) else v for v in r] for r in ws.iter_rows(values_only=True, max_col=9)]
if bad: sys.exit('\n'.join(bad))
(here / 'values.json').write_text(json.dumps(out, indent=0, ensure_ascii=False) + '\n')
