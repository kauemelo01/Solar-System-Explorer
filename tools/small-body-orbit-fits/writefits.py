# Update data/sb-orbits.js with fits/*.json and moonfits.json from the work folder.
import json
import os
from pathlib import Path
import re
import sys
from tempfile import NamedTemporaryFile


WORK = Path(os.environ.get('SSE_WORK', '~/solar-system-explorer-work/sbfit')).expanduser()
BUNDLED = Path(__file__).resolve().parents[2] / 'data' / 'sb-orbits.js'


def read_table(source, name):
    match = re.search(rf'^window\.{name}\s*=\s*(.+);[ \t]*$', source, re.MULTILINE)
    if not match:
        raise ValueError(f'Missing window.{name} in the existing orbit data')
    table = json.loads(match[1])
    if not isinstance(table, dict):
        raise ValueError(f'window.{name} must be a JSON object')
    return table


def rounded_windows(windows):
    # Keep the precision of the published tables.
    digits = (12, 12, 13, 13, 12, 8, 12, 8, 8, 10, 10, 10)
    return [[float(f'{window[i]:.{d}g}') for i, d in enumerate(digits)] for window in windows]


def main(out):
    baseline = out if out.is_file() else BUNDLED
    bodies, moons = {}, {}
    if baseline.is_file():
        source = baseline.read_text(encoding='utf-8')
        bodies = read_table(source, 'SB_FIT')
        moons = read_table(source, 'SBM_FIT')

    for fit_file in sorted((WORK / 'fits').glob('*.json')):
        fit = json.loads(fit_file.read_text(encoding='utf-8'))
        bodies[fit_file.stem] = rounded_windows(fit['w'])

    moon_file = WORK / 'moonfits.json'
    if moon_file.is_file():
        updates = json.loads(moon_file.read_text(encoding='utf-8-sig'))
        if not isinstance(updates, dict):
            raise ValueError(f'{moon_file} must contain a JSON object keyed by moon name')
        moons.update(updates)

    if not bodies or not moons:
        raise SystemExit('Both body and moon fits are required to write sb-orbits.js. '
                         'Provide the existing data or both sets of fit inputs.')

    source = (
        '// Small-body orbits fitted to JPL Horizons over 1800-2050 AD in time windows (tools/small-body-orbit-fits; docs/sources.md#small-body-orbits).\n'
        '// Each window: [t0, t1 (days from J2000), M0 (deg), n (deg/day), argument of perihelion w0 and rate, node and rate, M\'\' (deg/day^2), a (km), e, i (deg)], J2000 ecliptic.\n'
        'window.SB_FIT=' + json.dumps(dict(sorted(bodies.items())), separators=(',', ':')) + ';\n'
        '// Moons of dwarf planets and asteroids fitted to a reference ephemeris (JPL Horizons, or Proudfoot et al. 2024 for Haumea\'s moons),\n'
        '// same window format; t: the span the reference covers (days from J2000), outside which positions are estimates.\n'
        'window.SBM_FIT=' + json.dumps(moons, separators=(',', ':'), ensure_ascii=False) + ';\n'
    )
    file = NamedTemporaryFile(mode='w', dir=out.parent, encoding='utf-8', newline='\n', delete=False)
    staged = Path(file.name)
    try:
        with file:
            file.write(source)
        staged.replace(out)
    finally:
        if staged.exists():
            staged.unlink()
    print(len(bodies), 'bodies,', sum(map(len, bodies.values())), 'windows,',
          len(moons), 'moons ->', out)


if __name__ == '__main__':
    main(Path(sys.argv[1]) if len(sys.argv) > 1 else BUNDLED)
