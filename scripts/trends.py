"""Build selected, numeric teaching data from the PubChem Periodic Table CSV.
Usage: python3 scripts/trends.py downloaded.csv
Source: https://pubchem.ncbi.nlm.nih.gov/rest/pug/periodictable/CSV
"""
import csv
import re
import sys
from pathlib import Path

rows = list(csv.DictReader(Path(sys.argv[1]).open(encoding="utf-8")))
assert len(rows) == 118
out = [
    "// PubChem Periodic Table. See scripts/trends.py for provenance and the Lr exception.",
    "// [symbol, neutral electron configuration, electronegativity (Pauling), first ionisation energy (eV)]",
    "export const properties = [",
]
for i, row in enumerate(rows, 1):
    assert int(row["AtomicNumber"]) == i
    symbol = row["Symbol"]
    assert re.fullmatch("[A-Z][a-z]?", symbol)
    config = row["ElectronConfiguration"].split(" (")[0]
    config = re.sub(r"\]\s*", "] ", config)
    en, ie = row["Electronegativity"], row["IonizationEnergy"]
    if symbol == "Lr":
        # https://physics.nist.gov/cgi-bin/Elements/elInfo.pl?context=noframes&element=103
        config, ie = "[Rn] 5f14 7s2 7p1", "4.96"
    assert re.fullmatch(r"(\[[A-Z][a-z]\] )?(\d[spdf]\d{1,2} ?)+", config), config
    assert all(x == "" or 0 < float(x) < 30 for x in (en, ie))
    out.append(f"  ['{symbol}', '{config}', {float(en) if en else 'null'}, {float(ie) if ie else 'null'}],")
Path("src/content/trends.ts").write_text("\n".join(out) + "\n] as const\n")
