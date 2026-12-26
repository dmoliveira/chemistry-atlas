"""Refresh the teaching table from a local copy of the CIAAW abridged weights page."""
import html
import json
import re
import sys
from pathlib import Path

rows = []
for row in re.findall(r"<tr>(.*?)</tr>", Path(sys.argv[1]).read_text(), re.S):
    cells = [html.unescape(re.sub(r"<[^>]+>", "", cell)).strip()
             for cell in re.findall(r"<td>(.*?)</td>", row, re.S)]
    if len(cells) < 4 or not cells[0].isdigit():
        continue
    z, symbol, name, weight = cells[:4]
    assert int(z) == len(rows) + 1 and re.fullmatch("[A-Z][a-z]?", symbol)
    assert re.fullmatch(r"—|[0-9.]+ ± [0-9.]+", weight), cells
    rows.append([symbol, name.capitalize(), weight])
assert len(rows) == 118
output = """// Abridged standard atomic weights 2024. https://ciaaw.org/abridged-atomic-weights.htm
// The dash means no standard atomic weight is assigned. See scripts/weights.py.
export const weights = [
"""
output += "".join("  " + json.dumps(row,ensure_ascii=False).replace('"',"'") + ",\n" for row in rows)
Path("src/content/weights.ts").write_text(output + "] as const\n")
