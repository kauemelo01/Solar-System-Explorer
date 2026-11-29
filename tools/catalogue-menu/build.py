#!/usr/bin/env python3
"""Build data/catalogue.js, the structure of the app's Catalogue Menu, from the catalogue docs (docs/catalogue/*.md).

Each page of the catalogue becomes a page of the menu, each of its object sections a section, and every object row (its
<a id="..."></a> anchor, the app's object id) an entry, in the docs' order. Sections that list no objects (notes, sources,
how the data were built) are left out. On the constellations page, the zodiac table's 13 constellations make one section
and the other 75 another, so none is listed twice. The short descriptions of pages and sections are written here (INTRO);
the app writes each object's own description from its data.

Usage, from the repository root:  python3 tools/catalogue-menu/build.py
"""
import json, os, re, sys

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
DOCS = os.path.join(ROOT, 'docs', 'catalogue')
OUT = os.path.join(ROOT, 'data', 'catalogue.js')
PAGES = ['sun-planets', 'small-bodies', 'moons-mars', 'moons-jupiter', 'moons-saturn', 'moons-uranus', 'moons-neptune',
         'moons-pluto', 'moons-small-bodies', 'rings', 'sky', 'constellations']
SKIP = re.compile(r'^(Notes|Sources|How the data|Reference images|Background layers)')

# short descriptions: (page) for a page, (page, section heading without its count) for a section
INTRO = {
    'sun-planets': "The Sun and the eight planets, with the Earth's Moon. All the planets except Mercury and Venus have moons, and the four giants have rings.",
    'small-bodies': "The five IAU dwarf planets and the four largest candidates, with asteroids, centaurs and comets: spacecraft targets, parents of meteor showers, great comets and other notable bodies.",
    ('small-bodies', 'Dwarf planets'): "The IAU's five dwarf planets: round bodies orbiting the Sun that have not cleared their orbits of other bodies.",
    ('small-bodies', 'Dwarf planet candidates'): "The four largest bodies proposed as dwarf planets, by measured diameter.",
    ('small-bodies', 'Asteroids and centaurs'): "Asteroids visited by spacecraft or notable for their size or history, near-Earth asteroids, Jupiter trojans, centaurs between the giant planets, and Arrokoth in the Kuiper belt.",
    ('small-bodies', 'Comets'): "Periodic comets visited by spacecraft or parents of meteor showers, and three great comets.",
    'moons-mars': "Mars has two small, dark moons, Phobos and Deimos, whose origin is still debated.",
    'moons-jupiter': "Jupiter has 115 known moons: the four large Galilean moons, four small inner moons, and over a hundred small irregular moons in distant groups, most of them orbiting backwards.",
    ('moons-jupiter', 'Galilean'): "The four large moons Galileo discovered in 1610: Io, Europa, Ganymede and Callisto.",
    ('moons-jupiter', 'Inner (Amalthea)'): "Four small moons inside Io's orbit, whose dust feeds Jupiter's faint rings.",
    ('moons-jupiter', 'Himalia group'): "Irregular moons orbiting the same way as Jupiter turns, named after the group's largest member, Himalia.",
    ('moons-jupiter', 'Other prograde'): "Irregular moons orbiting the same way as Jupiter turns, outside the Himalia group.",
    ('moons-jupiter', 'Ananke group'): "Irregular moons orbiting backwards, named after the group's largest member, Ananke.",
    ('moons-jupiter', 'Carme group'): "Irregular moons orbiting backwards, named after the group's largest member, Carme.",
    ('moons-jupiter', 'Pasiphae group'): "Irregular moons orbiting backwards, named after the group's largest member, Pasiphae.",
    'moons-saturn': "Saturn has 292 known moons, more than any other planet: eight major moons, small moons among and near its rings, and more than 250 small irregular moons in three families.",
    ('moons-saturn', 'Major'): "Saturn's eight largest moons, from Mimas to Iapetus, with Titan, the second-largest moon in the solar system.",
    ('moons-saturn', 'Ring moons'): "Small moons in and near the rings, some shepherding their edges.",
    ('moons-saturn', 'Alkyonides'): "Three tiny moons between the orbits of Mimas and Enceladus.",
    ('moons-saturn', 'Trojans'): "Small moons sharing the orbits of Tethys and Dione, 60° ahead of or behind them.",
    ('moons-saturn', 'Inuit group'): "Irregular moons orbiting the same way as Saturn turns, named after figures of Inuit mythology.",
    ('moons-saturn', 'Gallic group'): "Irregular moons orbiting the same way as Saturn turns, named after figures of Gallic mythology.",
    ('moons-saturn', 'Norse group'): "Irregular moons orbiting backwards, named after figures of Norse mythology: the largest family, with Phoebe.",
    'moons-uranus': "Uranus has 29 known moons: five major moons, fourteen small inner moons and ten distant irregular moons, named after characters of Shakespeare and Pope.",
    ('moons-uranus', 'Major'): "Miranda, Ariel, Umbriel, Titania and Oberon, seen up close only by Voyager 2, in 1986.",
    ('moons-uranus', 'Inner'): "Small dark moons inside Miranda's orbit, among and near the rings.",
    ('moons-uranus', 'Irregular'): "Distant irregular moons, most of them orbiting backwards.",
    'moons-neptune': "Neptune has 16 known moons: Triton, a large moon on a backward orbit, seven inner moons and eight distant irregular moons.",
    ('moons-neptune', 'Triton'): "Neptune's largest moon, orbiting backwards: probably a captured Kuiper belt object.",
    ('moons-neptune', 'Inner'): "Seven small inner moons, the largest Proteus.",
    ('moons-neptune', 'Irregular'): "Distant irregular moons, among them Nereid on a very elongated orbit.",
    'moons-pluto': "Pluto and Charon, half its size, orbit a point between them; four small moons circle the pair.",
    ('moons-pluto', 'Charon'): "Pluto's large companion: the two always show each other the same face.",
    ('moons-pluto', 'Small moons'): "Styx, Nix, Kerberos and Hydra, circling Pluto and Charon together.",
    'moons-small-bodies': "Moons of dwarf planets, candidates and asteroids: Dysnomia, Hiʻiaka, Namaka, Weywot, Vanth, Xiangliu, Dimorphos (the target of NASA's DART impact) and the moons of three Jupiter trojans.",
    'rings': "Seven ring systems: the four giant planets, the dwarf planets Haumea and Quaoar, and the centaur Chariklo. Saturn's are the only bright ones; the others are faint or narrow.",
    ('rings', 'Giant planets'): "The rings of Jupiter, Saturn, Uranus and Neptune.",
    ('rings', 'Small bodies'): "Rings found by stellar occultations around Haumea, Quaoar and Chariklo.",
    'sky': "Beyond the solar system: nebulae, star clusters and galaxies, bright named stars and stars with known planets, each at its true position in the sky.",
    ('sky', 'Nebulae, clusters and galaxies'): "Star clusters, nebulae, galaxies and famous deep fields, with NASA, Hubble and Webb images.",
    ('sky', 'Stars with known planets'): "Five stars with planets, from Proxima Centauri, the nearest, to TRAPPIST-1, with seven.",
    ('sky', 'Named bright stars'): "Thirty bright stars with names, most of them among the brightest in the sky.",
    'constellations': "The International Astronomical Union's 88 constellations divide the whole sky with official boundaries. The Sun's yearly path crosses 13 of them.",
    ('constellations', 'The zodiac'): "The 13 constellations the Sun passes through each year, Ophiuchus included.",
    ('constellations', 'The other constellations'): "The other 75 constellations.",
}

def page(name):
    s = open(os.path.join(DOCS, name + '.md'), encoding='utf8').read()
    title = re.search(r'^# (.+)$', s, re.M).group(1).strip()
    secs, cur = [], {'title': None, 'items': []}
    for line in s.split('\n'):
        h = re.match(r'^## (.+?)\s*$', line)
        if h:
            if cur['items']: secs.append(cur)
            cur = {'title': h.group(1), 'items': [], 'skip': bool(SKIP.match(h.group(1)))}
            continue
        if cur.get('skip') or not line.startswith('|'): continue
        a = re.search(r'<a id="([^"]+)"></a>', line)
        if a: cur['items'].append(('ring:' if name == 'rings' else '') + a.group(1))
        elif name == 'constellations' and cur['title'] and cur['title'].startswith('The zodiac'):
            cur['items'] += re.findall(r'\]\(#(con-[a-z]+)\)', line)
    if cur['items']: secs.append(cur)
    out = []
    for sec in secs:
        t = sec['title']
        if name == 'constellations' and t and t.startswith('The zodiac'): t = 'The zodiac'
        if name == 'constellations' and t and t.startswith('All 88'):
            zod = set(out[0]['items']) if out else set()
            sec['items'] = [i for i in sec['items'] if i not in zod]; t = 'The other constellations'
        base = re.sub(r'\s*\(\d+\)$', '', t) if t else None
        if len(secs) == 1 and name in ('sun-planets', 'moons-small-bodies', 'moons-mars'): base = None   # one table: no section heading
        intro = INTRO.get((name, base)) if base else None
        if base and intro is None: sys.exit(f'no description for {name} / {base}')
        out.append({'title': base, 'intro': intro, 'items': sec['items']})
    if name not in INTRO: sys.exit('no description for page ' + name)
    return {'id': name, 'title': title, 'intro': INTRO[name], 'sections': out}

def main():
    cat = [page(p) for p in PAGES]
    n = sum(len(s['items']) for p in cat for s in p['sections'])
    with open(OUT, 'w', encoding='utf8') as f:
        f.write('// The Catalogue Menu: pages, sections and object ids in the order of docs/catalogue/*.md; built by tools/catalogue-menu/build.py\n')
        f.write('window.CATALOGUE=' + json.dumps(cat, ensure_ascii=False, separators=(',', ':')) + ';\n')
    print(f'{len(cat)} pages, {sum(len(p["sections"]) for p in cat)} sections, {n} entries -> {os.path.relpath(OUT, ROOT)}')
    for p in cat: print(' ', p['title'], [(s['title'], len(s['items'])) for s in p['sections']])

if __name__ == '__main__':
    main()
