# Natural pool

Plans for a natural swimming pool in Tallong

## Design summary

Current design, as modelled from `2d_top_view.svg`. Dimensions are indicative only: the drawing has no scale, so 1 mm = 10 cm was assumed to get a reasonable size.

### Layout

The pool is a rectangle with generously rounded corners (1.5 m radius), set on a slight hill with a level terrace around it. The uphill side has the dock and filter; the downhill side is a full-length planted strip, looking out over the slope.

Along its length the pool runs: **kids' entrance (shallow)** → **deep zone** → **planted shallow end**.

| Element | Size | Depth / height | Notes |
|---|---|---|---|
| Pool | 7.4 × 11.4 m (82 m²), 1.5 m corner radius | — | 25 cm walls with stone coping following the curves |
| Deep zone | 5.7 m (uphill wall to the downhill strip) × 5.1 m (29 m²) | 1.8 m floor, ~1.7 m water | in the middle of the pool |
| Shallow zones | full width, each end | 0.5 m floor, ~0.4 m water | vertical step down to the deep zone |
| Kids' entrance | open shallow area between the corner beds at one end | two entry steps from the edge | kept clear of plants so children can walk through to the deep zone |
| Planted beds | a 1.7 m strip along the whole downhill wall, 4 corner beds 1.25 × 2.85 m with rounded inner corners (the downhill ones just inside the strip), plus a 1 m strip along the far end wall (35 m², 42 % of surface) | bed surface 0.2 m below ground (~12 cm water) | reeds; lilies in the open shallow water at the planted end. The downhill strip also runs beside the deep zone, so there it is a solid shelf rising from the deep floor |
| Dock | 3.4 × 2.15 m timber deck | 0.18 m above ground | uphill side, beside the deep zone, with a ladder into it |
| Filter | 2.8 × 2.15 m reed bed | concrete-edged basin, 0.35 m above ground | uphill side, next to the dock; planted densely with reeds over gravel |
| Rock fountain | ~1.4 m across | ~0.8 m above water | small ornamental stack of rocks in the middle of the far-end planted strip; water bubbles from the top and trickles down into the pool |
| Border planting | band ~1.8 m wide around the outside of the pool | grasses and irises ~0.5–1 m, shrubs further back | softens the stone edge and screens the filter; kept off the downhill side (the view), the dock, the filter, the path to the dock and the kids' entrance |
| Trees | two, ~2.6 m canopy | — | uphill, as on the drawing |

Other figures: the water level is 8 cm below ground, the site falls about 12 % downhill, and the pool holds roughly 62 m³ (62,000 L).

There is no infinity edge: the walls and coping run at full height all the way round.

### Water circulation

Pool water is pumped to the filter, a reed bed, which returns it into the pool. Where it is drawn off (e.g. a skimmer), the pump and the underground pipework are not modelled.

### Open points

- **Drop-off at the kids' entrance:** the floor steps straight from 0.5 m to 1.8 m where the shallow entrance meets the deep zone. Consider a gentle slope, a step or a barrier.
- **Planting share:** the beds in the pool cover about 42 % of the surface. That is closer to what natural pools usually need, but water quality still leans on the reed-bed filter and its pump.
- **Water intake and overflow:** with the spillway gone, the pool needs a skimmer or intake to feed the filter pump, and an overflow for heavy rain.
- **Uphill wall:** on the drawing the pool outline reaches under the dock and filter; the model keeps the uphill wall at the dock's edge, as it makes no difference under the dock.
- **Scale:** all sizes follow from the assumed drawing scale and still need confirming.

## 3D model

A parametric Three.js model of the design above, built in the browser from `src/config.js` each time the page loads.

### Viewing

The page uses ES modules, so it must be served over HTTP rather than opened as a file:

```sh
python3 -m http.server 8080
```

Then open <http://localhost:8080>. Drag to orbit, scroll to zoom, right-drag to pan. After changing a file, hard-refresh (Ctrl+Shift+R) so the browser doesn't use a cached copy.

### Changing the design

- **Directly:** edit `src/config.js` (all values in metres, commented; origin at the pool centre, +x downhill, z along the pool as down the page on the drawing) and reload.
- **Live:** use the "Pool design" sliders. "Copy settings" copies the current values in `config.js` format to paste back in.
- **Export:** "Export .glb" downloads the model for Blender, SketchUp etc.

The panel bottom-left shows the pool, deep-zone, shallow and planted areas, the water volume and the site fall. Labels matching the drawing can be switched off under "Site".

For debugging, the browser console has `window.pool` (`camera`, `controls`, `params`, `scene`).

### Deploying

The model is published at <https://littlegecko.party/natural-pool-tallong/> (the old `/natural-pool/` address redirects there). After pushing, deploy on the droplet:

```sh
ssh bluering
cd ~/repos/natural-pool-tallong && just deploy
```

This copies `index.html` and `src/` to `/var/www/natural-pool-tallong`, which Caddy serves directly.

Since 2026-12-17 littlegecko.party is served by a Raspberry Pi (see `docs/PI_MIGRATION.md` in the `little-gecko-party` repo), so the live page is the Pi's copy: deploy it with `just deploy-pi` from a dev machine. `just deploy` still updates the VPS, which is kept as a fallback. The route itself lives in the `little-gecko-party` repo (`setup/Caddyfile`). The site is behind Cloudflare, which caches `.js` files, so a change to `src/` may need a Cloudflare cache purge before everyone sees it.

### Files

- `2d_top_view.svg` — the plan drawing (Inkscape)
- `justfile` — `just deploy`, run on the droplet, and `just deploy-pi`, run from a dev machine
- `index.html` — page shell and library imports (Three.js 0.160, lil-gui 0.19 from jsDelivr)
- `src/config.js` — design parameters
- `src/main.js` — scene construction, GUI and stats
