#!/bin/bash
# Makes the practice files, then lets LibreOffice work out every formula, so that previews show the numbers too.
set -euo pipefail
cd "$(dirname "$0")/../.."
python3 tools/practice/make_cases.py
uv run -q --with openpyxl --with python-docx python -W ignore tools/practice/make_files.py
tmp=$(mktemp -d); soffice --headless --convert-to xlsx:"Calc MS Excel 2007 XML" --outdir "$tmp" site/files/*.xlsx >/dev/null 2>&1
mv "$tmp"/*.xlsx site/files/; rmdir "$tmp"
uv run -q --with openpyxl python -W ignore tools/practice/read_values.py
