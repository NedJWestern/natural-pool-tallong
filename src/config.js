// Natural swimming pool — design parameters, translated from 2d_top_view.svg
// (drawing scale taken as 1 mm = 10 cm).
//
// All distances are in metres. The origin is the centre of the pool's water surface.
//   x = across the pool's width; +x is DOWNHILL, -x is uphill (dock side)
//   z = along the pool's length (matches "down the page" on the drawing)
//   y = height; ground level at the pool edge is 0
//
// Edit these values directly (then reload the page), or tweak them live with the
// sliders in the browser and use "Copy settings" to paste the result back here.

export const config = {
  pool: {
    width: 7.4,          // across (x)
    length: 11.4,        // along (z)
    wallThickness: 0.25,
    cornerRadius: 1.5,   // rounded corners (limited so the deep zone stays a straight band)
  },

  // Deep swim zone: from the uphill wall to the downhill planted strip, between these z positions.
  deep: { from: -2.7, to: 2.4, depth: 1.8 },

  // Shallow zones fill each end of the pool beyond the deep zone.
  // The -z end is the children's entrance: kept clear of plants, with entry steps.
  shallow: { depth: 0.5, entrySteps: true },

  // Planted beds: a strip along the whole downhill (+x) wall, one bed in each corner
  // of the shallow zones (the downhill ones just inside that strip), plus a strip
  // along the far (+z) end wall between the corner beds.
  plantBeds: {
    width: 1.25,         // across (x), from the side wall inwards
    length: 2.85,        // along (z), from the end wall towards the deep zone
    side: 1.7,           // width of the full-length strip along the downhill wall (0 = none)
    endStrip: 1.0,       // depth of the far-end strip (0 = none)
    cornerRadius: 0.5,   // rounding of each bed's inner corner
    topDepth: 0.2,       // bed surface below ground level (just under water)
  },

  // Timber dock on the uphill side wall, beside the deep zone.
  dock: { centre: 0.75, length: 3.4, depth: 2.15 },

  // Filter on the uphill side, next to the dock: a raised, concrete-edged reed bed
  // that pool water is pumped through before returning to the pool (pipework not modelled).
  filter: { centre: -2.5, length: 2.8, depth: 2.15, height: 0.35, reedSpacing: 0.45 },

  // Small ornamental rock fountain in the far-end planted strip (absolute position).
  fountain: { enabled: true, x: -0.9, z: 5.0, size: 1.4, height: 0.8 },

  // Planting outside the pool: grasses and irises by the edge, shrubs further back.
  // Kept off the downhill side so the view stays open, and clear of
  // the dock, the filter, the path to the dock and the kids' entrance.
  border: { enabled: true, width: 1.8, plants: 60 },

  // Trees (absolute positions; radius is the canopy radius).
  trees: [
    { x: -7.2, z: -4.25, radius: 1.3 },
    { x: -8.0, z: 5.05, radius: 1.3 },
  ],

  site: {
    slope: 0.12,         // fall of the natural ground towards +x (0.12 = 12 %)
  },

  waterLevel: -0.08,     // below ground level at the pool edge

  planting: {
    reedsPerBed: 5,      // reed clumps per corner-bed-sized area of planted bed
    lilyPads: 14,        // in the open shallow water at the planted (+z) end
    seed: 7,             // change to shuffle plant placement and the fountain rocks
  },

  showLabels: true,      // labels matching the drawing
};
