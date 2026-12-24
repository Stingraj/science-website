"""Build the compact data files in public/data and public/textures from raw downloads.

usage: python3 -I build_data.py RAW_DIR OUT_DIR
Every transformation applied to a source dataset is listed in public/data/PROVENANCE.json.
"""
import csv, glob, gzip, json, math, os, sqlite3, struct, sys

raw, out = sys.argv[1], sys.argv[2]
D = os.path.join(out, "data"); T = os.path.join(out, "textures"); P = os.path.join(out, "pdb")
for d in (D, T, P): os.makedirs(d, exist_ok=True)
prov = {}

# ── Elements (mendeleev, MIT) ───────────────────────────────────────────────
c = sqlite3.connect(glob.glob(f"{raw}/md/mendeleev/*.db")[0]); c.row_factory = sqlite3.Row
series = {r["id"]: r["name"] for r in c.execute("select * from series")}
ie = {r["atomic_number"]: r["ionization_energy"] for r in c.execute("select * from ionizationenergies where ion_charge=0")}
phase = {}
for r in c.execute("select * from phasetransitions"):
    # A temperature at which one solid form turns into another (tin, sulfur, selenium) is not a melting point.
    if not r["is_transition"]: phase.setdefault(r["atomic_number"], r)
ox = {}
for r in c.execute("select * from oxidationstates where category='main'"):
    ox.setdefault(r["atomic_number"], []).append(r["oxidation_state"])
iso = {}
for r in c.execute("select * from isotopes order by mass_number"):
    iso.setdefault(r["atomic_number"], []).append(r)
els = []
for r in c.execute("select * from elements order by atomic_number"):
    z = r["atomic_number"]; ph = phase.get(z)
    stable = [[i["mass_number"], i["abundance"]] for i in iso.get(z, []) if not i["is_radioactive"]]
    common = max(iso.get(z, []), key=lambda i: (i["abundance"] or 0, not i["is_radioactive"]), default=None)
    els.append(dict(z=z, s=r["symbol"], n=r["name"], b=r["block"], g=r["group_id"], p=r["period"], c=series.get(r["series_id"]),
        w=r["atomic_weight"], ec=r["electronic_configuration"], en=r["en_pauling"], ie=ie.get(z), ea=r["electron_affinity"],
        ra=r["atomic_radius"], rc=r["covalent_radius_pyykko"], rv=r["vdw_radius"], d=r["density"],
        mp=ph["melting_point"] if ph else None, bp=ph["boiling_point"] if ph else None, ox=sorted(ox.get(z, [])),
        cr=r["abundance_crust"], tc=r["thermal_conductivity"], col=r["jmol_color"], yr=r["discovery_year"],
        by=r["discoverers"], at=r["discovery_location"], no=r["name_origin"], ds=r["description"], us=r["uses"],
        rad=bool(r["is_radioactive"]), st=stable, mn=common["mass_number"] if common else None))
json.dump(els, open(f"{D}/elements.json", "w"), separators=(",", ":"), ensure_ascii=False)
prov["elements.json"] = dict(source="mendeleev 1.4.0 (L. M. Mentel)", url="https://github.com/lmmentel/mendeleev", license="MIT", kind="published",
    transform="Selected columns exported from the bundled SQLite database; no values changed. For tin, sulfur and selenium the melting point is that of the form that really melts; the database also lists temperatures at which one solid form turns into another.")

# ── Stars (HYG 4.1, CC BY-SA 4.0) ───────────────────────────────────────────
f = lambda v: float(v) if v not in ("", None) else None
stars = []
for r in csv.DictReader(open(f"{raw}/hyg_hygdata_v41.csv")):
    dist, mag, ci = f(r["dist"]), f(r["mag"]), f(r["ci"])
    if dist is None or dist >= 100000 or mag is None: continue
    if r["proper"] == "Sol": continue
    if mag <= 7.0 or dist <= 60:
        stars.append((mag, float(r["x"]), float(r["y"]), float(r["z"]), f(r["absmag"]), ci if ci is not None else float("nan"), r["proper"], r["spect"], r["con"], r["bayer"], r["hip"], dist))
stars.sort(key=lambda s: s[0])
with open(f"{D}/stars.bin", "wb") as h:
    for s in stars: h.write(struct.pack("<6f", s[1], s[2], s[3], s[0], s[4], s[5]))
names = [[i, s[6], s[7], s[8], round(s[11], 2)] for i, s in enumerate(stars) if s[6]]
def unit(s): n = math.sqrt(s[1]**2 + s[2]**2 + s[3]**2) or 1; return (s[1]/n, s[2]/n, s[3]/n)
bright = [(i, unit(s)) for i, s in enumerate(stars) if s[0] <= 6.6]
lines = {}; miss = 0
for ft in json.load(open("node_modules/d3-celestial/data/constellations.lines.json"))["features"]:
    segs = []
    for poly in ft["geometry"]["coordinates"]:
        idx = []
        for lon, lat in poly:
            a, b = math.radians(lon), math.radians(lat)
            v = (math.cos(b)*math.cos(a), math.cos(b)*math.sin(a), math.sin(b))
            i, dot = max(((i, u[0]*v[0]+u[1]*v[1]+u[2]*v[2]) for i, u in bright), key=lambda t: t[1])
            if dot > math.cos(math.radians(0.35)): idx.append(i)
            else: miss += 1
        if len(idx) > 1: segs.append(idx)
    lines.setdefault(ft["id"], []).extend(segs)
cn = {}
for ft in json.load(open("node_modules/d3-celestial/data/constellations.json"))["features"]:
    cn[ft["id"]] = ft["properties"].get("en") or ft["properties"].get("name")
json.dump(dict(count=len(stars), names=names, lines=lines, constellations=cn), open(f"{D}/stars.json", "w"), separators=(",", ":"), ensure_ascii=False)
print("stars", len(stars), "named", len(names), "unmatched constellation vertices", miss)
prov["stars.bin / stars.json"] = dict(source="HYG 4.1 (D. Nash): Hipparcos, Yale Bright Star, Gliese; constellation figures from d3-celestial 0.7.35 (O. Frohn)",
    url="https://codeberg.org/astronexus/hyg", license="CC BY-SA 4.0 (HYG); BSD-3-Clause (d3-celestial)", kind="measured",
    transform="Kept stars with V <= 7.0 or distance <= 60 pc and a valid distance. Position, V, absolute magnitude and B-V stored as float32. Constellation vertices matched to the nearest V <= 6.6 star within 0.35 degrees.")

# ── Exoplanets (Open Exoplanet Catalogue, MIT) ──────────────────────────────
cols = ["name", "mass", "radius", "period", "semimajoraxis", "eccentricity", "temperature", "discoverymethod", "discoveryyear", "system_distance", "hoststar_mass", "hoststar_radius", "hoststar_temperature"]
rows = []
for r in csv.DictReader(open(f"{raw}/oec.txt")):
    if "Confirmed planets" not in (r["list"] or ""): continue
    rows.append([ (r[k] or "").strip() for k in cols])
head = ["name", "mass_mjup", "radius_rjup", "period_days", "semi_major_axis_au", "eccentricity", "temperature_k", "discovery_method", "discovery_year", "distance_pc", "star_mass_msun", "star_radius_rsun", "star_temperature_k"]
with open(f"{D}/exoplanets.csv", "w", newline="") as h: w = csv.writer(h); w.writerow(head); w.writerows(rows)
print("exoplanets", len(rows), "with radius+period", sum(1 for r in rows if r[2] and r[3]))
prov["exoplanets.csv"] = dict(source="Open Exoplanet Catalogue (H. Rein et al., arXiv:1211.7121)", url="https://github.com/OpenExoplanetCatalogue/oec_tables", license="MIT", kind="published",
    transform="Confirmed planets only; 13 of 25 columns kept and renamed with units. Values unchanged.")

# ── Climate, penguins ───────────────────────────────────────────────────────
src = list(csv.DictReader(open(f"{raw}/co2.csv")))
with open(f"{D}/mauna_loa_co2.csv", "w", newline="") as h:
    w = csv.writer(h); w.writerow(["decimal_year", "co2_ppm", "trend_ppm"])
    for r in src: w.writerow([r["Decimal Date"], r["Average"], r.get("Trend") or r.get("Interpolated")])
prov["mauna_loa_co2.csv"] = dict(source="NOAA GML Mauna Loa CO2 monthly means, via datasets/co2-ppm", url="https://gml.noaa.gov/ccgg/trends/", license="US Government public domain; packaging PDDL", kind="measured", transform="Three columns kept and renamed.")
g = {}
for r in csv.DictReader(open(f"{raw}/gtemp.csv")): g.setdefault(r["Year"], {})[r["Source"]] = r["Mean"]
with open(f"{D}/global_temperature.csv", "w", newline="") as h:
    w = csv.writer(h); w.writerow(["year", "gistemp_anomaly_c", "gcag_anomaly_c"])
    for y in sorted(g, key=int): w.writerow([y, g[y].get("GISTEMP", ""), g[y].get("GCAG", g[y].get("gcag", ""))])
prov["global_temperature.csv"] = dict(source="NASA GISTEMP and NOAA GCAG annual anomalies, via datasets/global-temp", url="https://github.com/datasets/global-temp", license="US Government public domain; packaging PDDL", kind="measured", transform="Pivoted from long to wide; values unchanged.")
if os.path.exists(f"{raw}/penguins.json"):
    pg = json.load(open(f"{raw}/penguins.json"))
    with open(f"{D}/palmer_penguins.csv", "w", newline="") as h:
        w = csv.writer(h); w.writerow(["species", "island", "bill_length_mm", "bill_depth_mm", "flipper_length_mm", "body_mass_g", "sex"])
        for r in pg: w.writerow(["" if r.get(k) in (None, ".") else r.get(k) for k in ["Species", "Island", "Beak Length (mm)", "Beak Depth (mm)", "Flipper Length (mm)", "Body Mass (g)", "Sex"]])
    prov["palmer_penguins.csv"] = dict(source="Palmer Station LTER, K. Gorman; palmerpenguins, via vega-datasets", url="https://allisonhorst.github.io/palmerpenguins/", license="CC0", kind="measured", transform="Columns renamed; values unchanged.")

# ── Structures (PDB, CC0) ───────────────────────────────────────────────────
for fn in sorted(glob.glob(f"{raw}/*.pdb.gz")):
    pid = os.path.basename(fn)[:4]
    open(f"{P}/{pid}.pdb", "wb").write(gzip.open(fn).read())
prov["pdb/*.pdb"] = dict(source="Worldwide Protein Data Bank, 2024-01-01 snapshot on the AWS Registry of Open Data", url="https://www.wwpdb.org/", license="CC0 1.0", kind="measured", transform="Decompressed only.")

# ── Surface maps ────────────────────────────────────────────────────────────
from PIL import Image
Image.MAX_IMAGE_PIXELS = None
def tex(src, name, w, q=80):
    im = Image.open(src); im = im if im.mode in ("RGB", "RGBA") else im.convert("RGBA" if "A" in im.mode or im.mode == "P" else "RGB")
    if im.width > w: im = im.resize((w, max(1, round(im.height * w / im.width))), Image.LANCZOS)
    im.save(f"{T}/{name}.webp", quality=q, method=5)
S = f"{raw}/sss"
for s, n, w, q in [("8k_mercury.jpg","mercury",2048,74),("4k_venus_atmosphere.jpg","venus",2048,74),("8k_venus_surface.jpg","venus_surface",2048,74),("8k_earth_daymap.jpg","earth_day",4096,78),("8k_earth_nightmap.jpg","earth_night",4096,70),
    ("2k_earth_clouds.jpg","earth_clouds",2048,74),("2k_moon.jpg","moon",2048,78),("8k_mars.jpg","mars",2048,78),("8k_jupiter.jpg","jupiter",2048,80),("8k_saturn.jpg","saturn",2048,80),
    ("8k_saturn_ring_alpha.png","saturn_ring",2048,90),("2k_uranus.jpg","uranus",1024,80),("2k_neptune.jpg","neptune",1024,80),("2k_sun.jpg","sun",2048,74),("2kstars_milkyway.jpg","milkyway",2048,80)]:
    tex(f"{S}/{s}", n, w, q)
N = f"{raw}/tex"
for s, n in [("Jupiter_-_Io__A_","io"),("Jupiter_-_Europa","europa"),("Jupiter_-_Ganymede","ganymede"),("Jupiter_-_Callisto","callisto"),("Saturn_-_Titan","titan"),("Saturn_-_Enceladus","enceladus"),("Saturn_-_Rhea","rhea"),
    ("Saturn_-_Iapetus","iapetus"),("Saturn_-_Dione","dione"),("Saturn_-_Tethys","tethys"),("Saturn_-_Mimas","mimas"),("Neptune_-_Triton","triton"),("Pluto","pluto"),("Pluto_-_Charon","charon"),("Uranus_-_Miranda","miranda"),("Uranus_-_Titania","titania"),("Uranus_-_Ariel","ariel"),("Uranus_-_Oberon","oberon"),("Uranus_-_Umbriel","umbriel"),("Mars_-_Phobos","phobos"),("Mars_-_Deimos","deimos")]:
    tex(f"{N}/{s}.jpg", n, 1440, 76)
prov["textures (planets, Moon, Sun, Milky Way, ring)"] = dict(source="Solar System Scope texture library, based on NASA imagery and elevation data", url="https://www.solarsystemscope.com/textures/", license="CC BY 4.0", kind="measured", transform="Resampled to 1024-4096 px and re-encoded as WebP. The Sun, Venus atmosphere and gas giants include artistic colour treatment by the author.")
prov["textures (moons, Pluto, Charon)"] = dict(source="NASA 3D Resources; NASA/JPL-Caltech, USGS mosaics", url="https://github.com/nasa/NASA-3D-Resources", license="NASA media usage guidelines (generally not subject to US copyright)", kind="measured", transform="Re-encoded as WebP. Some moons have incomplete spacecraft coverage; blank regions are unmapped terrain.")
json.dump(prov, open(f"{D}/PROVENANCE.json", "w"), indent=1, ensure_ascii=False)
