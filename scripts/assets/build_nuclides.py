"""Binding energy of every measured nuclide, from the AME2020 atomic mass evaluation.
Source: the public-domain Python package periodictable, whose mass table is the AME2020 rounded table (Wang et al. 2021, doi:10.1088/1674-1137/abddaf).
usage: python3 -I scripts/assets/build_nuclides.py <path to periodictable/mass.py>"""
import json, re, sys
s = open(sys.argv[1]).read(); U = 931494.10242; MN = 1.00866491595; rows = re.findall(r'^(\d+)-([A-Z][a-z]?)-(\d+),([\d.]+)\(\d+\)(#?),([\d.]*)', s, re.M)
MH = float(next(r[3] for r in rows if r[0] == '1' and r[2] == '1')); out = []; sym = {}
for z, el, a, m, est, ab in rows:
    z, a = int(z), int(a); sym[z] = el
    if a < 2 or z < 1: continue
    out.append([z, a - z, round((z * MH + (a - z) * MN - float(m)) * U / a, 3), round(float(ab), 4) if ab else 0])
json.dump({'about': 'Z, N, binding energy per nucleon in keV (AME2020), natural abundance in percent', 'symbols': [sym.get(i, '') for i in range(max(sym) + 1)], 'nuclides': out}, open('public/data/nuclides.json', 'w'), separators=(',', ':'), ensure_ascii=False)
print(len(out), max(out, key=lambda q: q[2]))
