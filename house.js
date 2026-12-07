// house.js : every measurement in the model, in metres. Edit numbers here only.
//
// Origin = rear left EXTERNAL corner as drawn on the floorplan.
// x to the right, y towards the front of the house, z up.
// "Left" and "right" mean as drawn on the floorplan (front of house at the bottom).
//
// est(value, note) marks an ESTIMATED value that still needs checking on site.
// Plain numbers are official floorplan figures or things we have measured.
// When you measure something, replace est(0.50, "...") with the plain number 0.52.
//
// Formulas (strings) may use names from `dims` and from `lines`, numbers,
// and + - * / ( ). Lines may use lines defined above them.

const est = (value, note = "") => ({ value, estimated: true, note });

window.HOUSE = {
  meta: {
    address: "1 Fetty Place, Two Locks, Cwmbran",
    source: "floorplan.jpg (Rightmove floorplan)",
    units: "m",
  },

  // ------------------------------------------------------------------
  // 1. Base dimensions. Everything else is built from these.
  // ------------------------------------------------------------------
  dims: {
    // Construction
    extWall:        est(0.28, "external cavity wall: measure the depth at a window reveal"),
    intWall:        est(0.10, "internal partitions"),
    porchWall:      est(0.15, "uPVC porch on a dwarf wall"),
    groundSlab:     est(0.10, "only affects how the ground floor slab is drawn"),
    ceilingGround:  est(2.40, "ground floor ceiling height"),
    ceilingFirst:   est(2.40, "first floor ceiling height"),
    floorZone:      est(0.25, "joists plus ceiling between the storeys"),

    // Official room sizes (floorplan)
    kitchenWidth:   2.71,
    kitchenLength:  est(5.35, "official 4.90 leaves no room for the stairs; 5.35 is scaled from the drawing"),
    livingWidth:    2.86,
    houseDepthIn:   6.38,   // living room length = internal depth of the house
    bathWidth:      2.30,
    rearRoomsDepth: est(2.00, "bedroom 2 says 2.00 deep, bathroom says 1.84; they share a wall line"),
    bed3Width:      1.82,
    bed3Length:     3.36,

    // Other layout figures
    landingNotch:   est(1.10, "how far the landing reaches past the spine wall, outside bedroom 1's door"),
    porchProject:   0.85,   // porch sticks out this far beyond the main front wall
    porchInWidth:   est(1.74, "inside width of the porch"),
    porchHeight:    est(2.20, "height of porch walls to the bottom of its roof"),
    porchArchHeight: est(2.10, "height of the gap between hall and porch"),
    boilerDepth:    est(0.75, "boiler cupboard, measured from the left wall"),
    b3CupToFront:   est(1.60, "bedroom 3 cupboard: far edge from the front wall"),
    b3CupFromFront: est(0.90, "bedroom 3 cupboard: near edge from the front wall"),
    b3CupRaise:     est(0.35, "bedroom 3 cupboard floor is raised over the stairs (bulkhead)"),
    boxingWidth:    est(0.38, "boxed-in block in the kitchen (probably the living room chimney breast), base units stand in front of it"),
    boxingFromRear: est(1.40, "where the kitchen boxing starts, from the rear wall"),
  },

  // Used when an opening does not give its own value.
  defaults: {
    doorWidth:    est(0.76, "standard internal door leaf"),
    doorHeight:   est(1.98, "standard internal door"),
    doorOpenDeg:  70,       // how far doors are drawn open, in degrees (display only)
    windowSill:   est(0.90),
    windowHeight: est(1.05),
  },

  // How things are drawn. Not real measurements.
  display: {
    frameWidth:     0.05,
    frameDepth:     0.07,
    leafThickness:  0.04,
    glassThickness: 0.01,
    treadThickness: 0.03,
    riserThickness: 0.02,
    roofThickness:  0.15,
    siteSize:       30,
    deskTopThickness: 0.03,
    legSize:          0.05,
    worktopThickness: 0.04,
    bathWall:         0.06,
    shelfOuterPanel:  0.039,
    shelfInnerPanel:  0.015,
    measureDot:       0.025,  // size of the end points of a 3D measurement
  },

  // ------------------------------------------------------------------
  // 2. Named reference lines (positions across and along the house).
  // ------------------------------------------------------------------
  lines: {
    x: {
      extL:       "0",
      inL:        "extL + extWall",           // inside face of the left (gable) wall
      boilerR:    "inL + boilerDepth",
      boilerWallR:"boilerR + intWall",
      bed3R:      "inL + bed3Width",           // bed 3 right wall = left wall of the stairs
      stairL:     "bed3R + intWall",
      bathR:      "inL + bathWidth",
      bed2L:      "bathR + intWall",
      spineL:     "inL + kitchenWidth",        // kitchen / living room wall, continues upstairs
      spineR:     "spineL + intWall",
      boxingL:    "spineL - boxingWidth",
      notchR:     "spineR + landingNotch",
      notchWallR: "notchR + intWall",
      inR:        "spineR + livingWidth",      // inside face of the right (party) wall
      extR:       "inR + extWall",
      porchR:     "inL + porchInWidth",
      porchExtR:  "porchR + porchWall",
    },
    y: {
      extRear:    "0",
      inRear:     "extRear + extWall",         // inside face of the rear wall
      rearRoomsF: "inRear + rearRoomsDepth",   // front of bathroom and bedroom 2
      landingR:   "rearRoomsF + intWall",
      inFront:    "inRear + houseDepthIn",     // inside face of the front wall
      extFront:   "inFront + extWall",
      bed3In:     "inFront - bed3Length",      // inside of bedroom 3's rear wall (also top of stairs)
      bed3WallR:  "bed3In - intWall",
      kitchenF:   "inRear + kitchenLength",
      hallR:      "kitchenF + intWall",        // also the foot of the stairs
      boxingR:    "inRear + boxingFromRear",
      b3CupR:     "inFront - b3CupToFront",
      b3CupF:     "inFront - b3CupFromFront",
      porchExt:   "extFront + porchProject",
      porchIn:    "porchExt - porchWall",
    },
  },

  // ------------------------------------------------------------------
  // 3. Levels. z = finished floor level. Walls are drawn from wallsFrom up to z + ceiling.
  // ------------------------------------------------------------------
  levels: {
    ground: { name: "Ground floor", z: "0",                          ceiling: "ceilingGround", wallsFrom: "0",             slab: "groundSlab" },
    first:  { name: "First floor",  z: "ceilingGround + floorZone",  ceiling: "ceilingFirst",  wallsFrom: "ceilingGround", slab: "floorZone" },
  },

  // ------------------------------------------------------------------
  // 4. Walls: straight boxes between two x lines and two y lines.
  //    kind: external | party | internal | boxing | porch
  //    Optional: height (above that floor), base (absolute z), estimated: true
  // ------------------------------------------------------------------
  walls: [
    // Ground floor
    { id: "gf-rear",        level: "ground", x: ["extL", "extR"],      y: ["extRear", "inRear"],   kind: "external" },
    { id: "gf-gable",       level: "ground", x: ["extL", "inL"],       y: ["inRear", "inFront"],   kind: "external" },
    { id: "gf-party",       level: "ground", x: ["inR", "extR"],       y: ["inRear", "inFront"],   kind: "party", estimated: true },
    { id: "gf-front",       level: "ground", x: ["extL", "extR"],      y: ["inFront", "extFront"], kind: "external" },
    { id: "gf-spine",       level: "ground", x: ["spineL", "spineR"],  y: ["inRear", "inFront"],   kind: "internal" },
    { id: "gf-kitchen-hall",level: "ground", x: ["inL", "stairL"],     y: ["kitchenF", "hallR"],   kind: "internal" },
    { id: "gf-stair-left",  level: "ground", x: ["bed3R", "stairL"],   y: ["bed3WallR", "kitchenF"], kind: "internal" },
    { id: "gf-stair-rear",  level: "ground", x: ["stairL", "spineL"],  y: ["bed3WallR", "bed3In"], kind: "internal" },
    { id: "gf-boxing",      level: "ground", x: ["boxingL", "spineL"], y: ["boxingR", "bed3WallR"], kind: "boxing", estimated: true },
    { id: "gf-porch-left",  level: "ground", x: ["extL", "inL"],       y: ["extFront", "porchExt"], kind: "porch", height: "porchHeight" },
    { id: "gf-porch-front", level: "ground", x: ["inL", "porchR"],     y: ["porchIn", "porchExt"],  kind: "porch", height: "porchHeight" },
    { id: "gf-porch-right", level: "ground", x: ["porchR", "porchExtR"], y: ["extFront", "porchExt"], kind: "porch", height: "porchHeight" },

    // First floor
    { id: "ff-rear",        level: "first", x: ["extL", "extR"],       y: ["extRear", "inRear"],   kind: "external" },
    { id: "ff-gable",       level: "first", x: ["extL", "inL"],        y: ["inRear", "inFront"],   kind: "external" },
    { id: "ff-party",       level: "first", x: ["inR", "extR"],        y: ["inRear", "inFront"],   kind: "party", estimated: true },
    { id: "ff-front",       level: "first", x: ["extL", "extR"],       y: ["inFront", "extFront"], kind: "external" },
    { id: "ff-rear-rooms",  level: "first", x: ["inL", "inR"],         y: ["rearRoomsF", "landingR"], kind: "internal" },
    { id: "ff-bath-bed2",   level: "first", x: ["bathR", "bed2L"],     y: ["inRear", "rearRoomsF"], kind: "internal" },
    { id: "ff-boiler",      level: "first", x: ["boilerR", "boilerWallR"], y: ["landingR", "bed3WallR"], kind: "internal" },
    { id: "ff-b3-rear",     level: "first", x: ["inL", "stairL"],      y: ["bed3WallR", "bed3In"], kind: "internal" },
    { id: "ff-b3-right",    level: "first", x: ["bed3R", "stairL"],    y: ["bed3In", "inFront"],   kind: "internal" },
    { id: "ff-landing-bed1",level: "first", x: ["spineL", "notchWallR"], y: ["bed3WallR", "bed3In"], kind: "internal" },
    { id: "ff-notch",       level: "first", x: ["notchR", "notchWallR"], y: ["landingR", "bed3WallR"], kind: "internal" },
    { id: "ff-spine",       level: "first", x: ["spineL", "spineR"],   y: ["bed3In", "inFront"],   kind: "internal" },
    { id: "ff-cup-rear",    level: "first", x: ["stairL", "spineL"],   y: ["b3CupR", "b3CupR + intWall"], kind: "internal",
      base: "ceilingGround + b3CupRaise", estimated: true },
    { id: "ff-cup-mid",     level: "first", x: ["stairL", "spineL"],   y: ["b3CupF", "b3CupF + intWall"], kind: "internal", estimated: true },
  ],

  // ------------------------------------------------------------------
  // 5. Openings sit in a wall. They run from (from + offset) for `width` metres
  //    along the wall. A negative offset goes back from the `from` line.
  //    sill and height are measured up from that floor.
  //    Doors: hinge = which end the hinge is at, as seen on the floorplan
  //           (left/right for walls running across, rear/front for walls running front to back).
  //           swing = which way the door opens (rear/front or left/right).
  //           closed: true = starts closed (doors start open otherwise). You can open and
  //           close doors in the page too; that is remembered in your browser only.
  // ------------------------------------------------------------------
  openings: [
    // Ground floor, rear wall
    { id: "k-window",   wall: "gf-rear", type: "window", from: "inL", offset: est(0.04), width: est(0.64),
      sill: est(1.05), height: est(1.00) },
    { id: "k-backdoor", wall: "gf-rear", type: "door", from: "inL", offset: est(0.73), width: est(0.84),
      height: est(2.00), hinge: "right", swing: "front", exterior: true },
    { id: "lr-french",  wall: "gf-rear", type: "door", leaves: 2, from: "spineR", offset: est(0.61), width: est(1.54),
      height: est(2.05), swing: "rear", exterior: true },

    // Ground floor, front
    { id: "lr-window",  wall: "gf-front", type: "window", from: "spineR", offset: est(0.31), width: est(2.14),
      sill: est(0.85), height: est(1.20) },
    { id: "porch-arch", wall: "gf-front", type: "opening", from: "inL", offset: 0, width: "porchInWidth",
      height: "porchArchHeight" },
    { id: "front-door", wall: "gf-porch-front", type: "door", from: "inL", offset: est(0.40), width: est(0.84),
      height: est(2.00), hinge: "right", swing: "rear", exterior: true },
    { id: "porch-win-l", wall: "gf-porch-front", type: "window", from: "inL", offset: est(0.04), width: est(0.30),
      sill: est(0.90), height: est(1.10) },
    { id: "porch-win-r", wall: "gf-porch-front", type: "window", from: "inL", offset: est(1.32), width: est(0.30),
      sill: est(0.90), height: est(1.10) },

    // Ground floor, internal
    { id: "k-lr-door",   wall: "gf-spine", type: "door", from: "inRear", offset: est(0.45), hinge: "rear", swing: "left" },
    { id: "hall-lr-door",wall: "gf-spine", type: "door", from: "inFront", offset: est(-0.85), hinge: "front", swing: "left" },
    { id: "hall-k-door", wall: "gf-kitchen-hall", type: "door", from: "inL", offset: est(0.80), hinge: "right", swing: "rear" },
    { id: "understairs", wall: "gf-stair-left", type: "door", from: "bed3In", offset: est(0.05), width: est(0.65),
      hinge: "rear", swing: "left" },

    // First floor, rear and front walls
    { id: "bath-window", wall: "ff-rear", type: "window", from: "inL", offset: est(0.82), width: est(1.10),
      sill: est(1.00), height: est(0.95) },
    { id: "b2-window",   wall: "ff-rear", type: "window", from: "bed2L", offset: est(0.80), width: est(1.44) },
    { id: "b3-window",   wall: "ff-front", type: "window", from: "inL", offset: est(0.50, "about 0.5 from the left wall"),
      width: est(1.05, "about 1.05 wide") },
    { id: "b1-window",   wall: "ff-front", type: "window", from: "spineR", offset: est(0.54), width: est(1.54) },

    // First floor, internal
    { id: "bath-door",   wall: "ff-rear-rooms", type: "door", from: "bathR", offset: est(-0.85), hinge: "right", swing: "rear" },
    { id: "b2-door",     wall: "ff-rear-rooms", type: "door", from: "bed2L", offset: est(0.55), hinge: "left", swing: "rear" },
    { id: "b3-door",     wall: "ff-b3-rear", type: "door", from: "bed3R", offset: est(-0.95), hinge: "left", swing: "front" },
    { id: "b3-cupboard", wall: "ff-b3-right", type: "door", from: "b3CupR", offset: est(0.12), width: est(0.55),
      sill: "b3CupRaise", height: est(1.60), hinge: "front", swing: "left" },
    { id: "b1-cupboard", wall: "ff-spine", type: "door", from: "inFront", offset: est(-0.75), width: est(0.60),
      hinge: "rear", swing: "right" },
    { id: "b1-door",     wall: "ff-notch", type: "door", from: "landingR", offset: est(0.05), hinge: "front", swing: "right" },
    { id: "boiler-doors",wall: "ff-boiler", type: "door", leaves: 2, from: "landingR", offset: est(0.06), width: est(0.70),
      swing: "right" },
  ],

  // ------------------------------------------------------------------
  // 6. Rooms: one or more rectangles (an L-shape is two).
  //    official = [across (x), front to back (y)] from the floorplan, used to check the model.
  // ------------------------------------------------------------------
  rooms: [
    // Ground floor
    { id: "kitchen", level: "ground", name: "Kitchen", official: [2.71, 4.90],
      rects: [{ x: ["inL", "spineL"], y: ["inRear", "bed3WallR"] },
              { x: ["inL", "bed3R"],  y: ["bed3WallR", "kitchenF"] }] },
    { id: "living",  level: "ground", name: "Living room", official: [2.86, 6.38],
      rects: [{ x: ["spineR", "inR"], y: ["inRear", "inFront"] }] },
    { id: "hall",    level: "ground", name: "Hall",
      rects: [{ x: ["inL", "spineL"], y: ["hallR", "inFront"] },
              { x: ["inL", "porchR"], y: ["inFront", "porchIn"] }] },

    // First floor
    { id: "bathroom", level: "first", name: "Bathroom", official: [2.30, 1.84],
      rects: [{ x: ["inL", "bathR"], y: ["inRear", "rearRoomsF"] }] },
    { id: "bed2",     level: "first", name: "Bedroom 2", official: [3.37, 2.00],
      rects: [{ x: ["bed2L", "inR"], y: ["inRear", "rearRoomsF"] }] },
    { id: "landing",  level: "first", name: "Landing",
      rects: [{ x: ["boilerWallR", "notchR"], y: ["landingR", "bed3WallR"] },
              { x: ["stairL", "spineL"],      y: ["bed3WallR", "bed3In"] }] },
    { id: "boiler",   level: "first", name: "Boiler cupboard", kind: "cupboard",
      rects: [{ x: ["inL", "boilerR"], y: ["landingR", "bed3WallR"] }] },
    { id: "bed3",     level: "first", name: "Bedroom 3 (office)", official: [1.82, 3.36],
      rects: [{ x: ["inL", "bed3R"], y: ["bed3In", "inFront"] }] },
    { id: "b3-cup",   level: "first", name: "Cupboard", kind: "cupboard", floorRaise: "b3CupRaise", estimated: true,
      rects: [{ x: ["stairL", "spineL"], y: ["b3CupR + intWall", "b3CupF"] }] },
    { id: "b1-cup",   level: "first", name: "Cupboard", kind: "cupboard", estimated: true,
      rects: [{ x: ["stairL", "spineL"], y: ["b3CupF + intWall", "inFront"] }] },
    { id: "bed1",     level: "first", name: "Bedroom 1", official: [2.93, 4.29], note: "4.29 is the max length",
      rects: [{ x: ["spineR", "inR"],     y: ["bed3In", "inFront"] },
              { x: ["notchWallR", "inR"], y: ["landingR", "bed3In"] }] },
  ],

  // ------------------------------------------------------------------
  // 7. Stairs. foot = line of the first riser, top = line of the last riser.
  //    Drawn as a straight flight for now; the floorplan shows winders.
  // ------------------------------------------------------------------
  stairs: [
    { id: "main", from: "ground", to: "first", x: ["stairL", "spineL"], foot: "hallR", top: "bed3In",
      risers: est(13, "count the steps"), winders: est(3, "winders at the top; not drawn yet") },
  ],

  // ------------------------------------------------------------------
  // 8. Roofs. eaves = height of the bottom edge of the roof.
  //    gables = wall triangles filled in under the roof (x ranges).
  // ------------------------------------------------------------------
  roofs: [
    { id: "main", type: "gable", x: ["extL", "extR"], y: ["extRear", "extFront"],
      eaves: "ceilingGround + floorZone + ceilingFirst",
      pitchDeg: est(35), overhang: est(0.20), vergeLeft: est(0.10), vergeRight: 0,
      gables: [{ x: ["extL", "inL"] }, { x: ["inR", "extR"] }] },
    { id: "porch", type: "lean-to", fall: "front", x: ["extL", "porchExtR"], y: ["extFront", "porchExt"],
      eaves: "porchHeight", pitchDeg: est(15), overhang: est(0.15), vergeLeft: est(0.05), vergeRight: est(0.05),
      gables: [{ x: ["extL", "inL"] }, { x: ["porchR", "porchExtR"] }] },
  ],

  // ------------------------------------------------------------------
  // 9. Fixtures and furniture.
  //
  //    size   = [width, depth, height]. Width is left to right as you face the item's front.
  //    facing = which way the item's front faces on the floorplan: front, rear, left or right.
  //    Position: give ONE of left / right / midX and ONE of rear / front / midY. These are the
  //    item's edges as seen on the floorplan, e.g. left: "inL" = touching the left wall.
  //    z      = height of the item's base above its floor (default 0), e.g. on top of a desk.
  //    Ids must be one word (no spaces or hyphens) so formulas can refer to them.
  //    Formulas can use lines, dims, and edges of items listed ABOVE this one:
  //    name.left, name.right, name.rear, name.front, name.midX, name.midY, name.top.
  //    type (how it is drawn): box, desk, drawers, shelf, chair, monitor, bath, wc, basin, worktop, paint,
  //    bed, sofa, cornerSofa (L-shaped: also give seatDepth and side "left" or "right").
  //    show: false hides an item without deleting it.
  //    clearanceIgnore: items to look past when measuring the space in front (e.g. the desk chair).
  //    combo: "name" links furniture so it moves and rotates together in the plan (same name = same combo).
  // ------------------------------------------------------------------
  fixtures: [
    // Bathroom (positions scaled from the floorplan)
    { id: "bath", name: "Bath", type: "bath", level: "first", size: [est(1.70), est(0.70), est(0.55)],
      facing: "right", left: "inL", rear: "inRear", color: "#f4f4f2" },
    { id: "wc", name: "WC", type: "wc", level: "first", size: [est(0.38), est(0.65), est(0.80)],
      facing: "front", midX: est("inL + 1.79"), rear: "inRear", color: "#f4f4f2" },
    { id: "basin", name: "Basin", type: "basin", level: "first", size: [est(0.55), est(0.45), est(0.85)],
      facing: "rear", midX: est("inL + 1.11"), front: "rearRoomsF", color: "#f4f4f2" },

    // Kitchen (layout from the listing photos 8 to 13; all sizes and positions to measure).
    // Left (gable) wall, from the rear: sink under the window, washing machine, base unit,
    // oven under the hob with a chimney hood above, base units, fridge freezer at the hall end.
    { id: "fridge", name: "Fridge freezer", type: "box", level: "ground", size: [est(0.60), est(0.65), est(1.80)],
      facing: "right", left: "inL", front: "kitchenF", color: "#f2f2ef" },
    { id: "worktop", name: "Worktop", type: "worktop", level: "ground",
      size: ["fridge.rear - inRear", est(0.60), est(0.90)],   // runs from the rear wall to the fridge
      facing: "right", left: "inL", rear: "inRear", color: "#ece6d6", topColor: "#8a6a48" },
    { id: "sink", name: "Sink", type: "box", level: "ground", size: [est(1.00), est(0.50), 0.02],
      facing: "right", left: "inL + 0.05", rear: est("inRear + 0.47"), z: "worktop.top", color: "#b8bec4" },
    { id: "hob", name: "Hob", type: "box", level: "ground", size: [est(0.60), est(0.52), 0.01],
      facing: "right", left: "inL + 0.04", rear: est("inRear + 2.56"), z: "worktop.top", color: "#26282a" },
    // Appliance fronts set into the worktop run (drawn as their front faces so they don't overlap it)
    { id: "washer", name: "Washing machine", type: "box", level: "ground", size: [est(0.60), 0.02, est(0.82)],
      facing: "right", left: "worktop.right", rear: "sink.front", z: 0.02, color: "#fbfbfb", label: false },
    { id: "oven", name: "Oven", type: "box", level: "ground", size: ["hob.front - hob.rear", 0.02, est(0.72)],
      facing: "right", left: "worktop.right", rear: "hob.rear", z: est(0.10), color: "#2b2d30", label: false },
    // Chimney hood over the hob
    { id: "hood", name: "Cooker hood", type: "box", level: "ground", size: ["hob.front - hob.rear", est(0.50), 0.12],
      facing: "right", left: "inL", rear: "hob.rear", z: est(1.60), color: "#b9bdc1", label: false },
    { id: "hoodFlue", name: "Hood chimney", type: "box", level: "ground", size: [0.25, 0.25, "ceilingGround - hood.top"],
      facing: "right", left: "inL", midY: "hob.midY", z: "hood.top", color: "#b9bdc1", label: false },
    // Wall cupboards on the left wall, either side of the hood
    { id: "wallUnitsL1", name: "Wall cupboards", type: "box", level: "ground", size: [est(1.20), est(0.32), est(0.72)],
      facing: "right", left: "inL", front: "hob.rear", z: est(1.45), color: "#ece6d6", label: false },
    { id: "wallUnitsL2", name: "Wall cupboards", type: "box", level: "ground", size: ["fridge.rear - hob.front", est(0.32), est(0.72)],
      facing: "right", left: "inL", rear: "hob.front", z: est(1.45), color: "#ece6d6", label: false },

    // Right side: small base unit in the rear corner by the back door (microwave), wall cupboard above
    { id: "cornerUnit", name: "Corner unit", type: "worktop", level: "ground", size: [est(0.60), est(0.45), est(0.90)],
      facing: "front", right: "spineL", rear: "inRear", color: "#ece6d6", topColor: "#8a6a48" },
    { id: "wallUnitC", name: "Wall cupboard", type: "box", level: "ground", size: [est(0.60), est(0.32), est(0.72)],
      facing: "front", right: "spineL", rear: "inRear", z: est(1.45), color: "#ece6d6", label: false },
    // Then, past the living room door, base units (3 drawers and a double cupboard) against the
    // boxed-in chimney breast, with three wall cupboards above
    { id: "baseUnitsR", name: "Base units", type: "worktop", level: "ground", size: [est(1.20), est(0.60), est(0.90)],
      facing: "left", right: "boxingL", front: "bed3WallR", color: "#ece6d6", topColor: "#8a6a48" },
    { id: "wallUnitsR", name: "Wall cupboards", type: "box", level: "ground", size: ["baseUnitsR.front - baseUnitsR.rear", est(0.32), est(0.72)],
      facing: "left", right: "boxingL", front: "bed3WallR", z: est(1.45), color: "#ece6d6", label: false },

    // Landing
    { id: "boiler", name: "Boiler", type: "box", level: "first", size: [est(0.40), est(0.30), est(0.70)],
      facing: "right", left: "inL", midY: "(landingR + bed3WallR) / 2", z: est(1.10), color: "#f0f0f0",
      label: false },   // the cupboard is already labelled
  ],

  furniture: [
    // Bedroom 3 (Jack's office), layout "Option A": all along the left (gable) wall,
    // from the window wall towards the door.
    { id: "desk", name: "Desk", type: "desk", level: "first", size: [1.40, 0.80, 0.74],
      facing: "right", left: "inL", front: "inFront", color: "#c8a97e",
      clearanceIgnore: ["chair"] },
    { id: "monitor1", name: "Monitor 27in", type: "monitor", level: "first",
      size: [est(0.614), est(0.20), est(0.52)], screenHeight: est(0.37),
      facing: "right", left: "inL + 0.05", rear: "desk.rear + 0.07", z: "desk.top", color: "#1d1f22", label: false },
    { id: "monitor2", name: "Monitor 27in", type: "monitor", level: "first",
      size: [est(0.614), est(0.20), est(0.52)], screenHeight: est(0.37),
      facing: "right", left: "inL + 0.05", rear: "monitor1.front + 0.02", z: "desk.top", color: "#1d1f22", label: false },
    { id: "chair", name: "Chair", type: "chair", level: "first", size: [est(0.65), est(0.65), est(1.10)], seat: est(0.48),
      facing: "left", left: "desk.right", midY: "desk.midY", color: "#33373b" },
    { id: "drawers", name: "Drawers", type: "drawers", level: "first",
      size: [1.08, 0.50, est(0.80, "drawers height still to measure")], drawers: 4,
      facing: "right", left: "inL", front: "desk.rear", color: "#ece8e0" },
    { id: "kallax", name: "Kallax 2x2", type: "shelf", level: "first", size: [0.77, 0.40, 0.77], grid: [2, 2],
      facing: "right", left: "inL", front: "drawers.rear", color: "#f3f1ec" },
    // Optional dark green feature wall behind the desk (set show: false to hide).
    { id: "greenWall", name: "Green wall", type: "paint", level: "first", show: true,
      size: ["inFront - desk.rear", 0.005, "ceilingFirst"],
      facing: "right", left: "inL", front: "inFront", color: "#2f4a3a" },
  ],

  // ------------------------------------------------------------------
  // 9b. Furniture presets for the "Add furniture" button in the plan view.
  //     Typical UK sizes [width, depth, height] in metres, NOT measured: all estimated.
  //     Change them to your own pieces' sizes, or add more. Width is left to right as you
  //     face the front; for beds the front is the foot end and the height is the headboard.
  //     Beds are mattress sizes; a frame usually adds 5 to 15 cm each way.
  //     Extra fields: mattressTop (bed), seat (sofa, chair), seatDepth and side (cornerSofa),
  //     drawers (drawers), grid (shelf).
  // ------------------------------------------------------------------
  furniturePresets: [
    { group: "Bedroom", name: "Single bed",       type: "bed",     size: [0.90, 1.90, 0.90], mattressTop: 0.50, color: "#b9c4cc", estimated: true },
    { group: "Bedroom", name: "Small double bed", type: "bed",     size: [1.20, 1.90, 1.00], mattressTop: 0.50, color: "#b9c4cc", estimated: true },
    { group: "Bedroom", name: "Double bed",       type: "bed",     size: [1.35, 1.90, 1.00], mattressTop: 0.50, color: "#b9c4cc", estimated: true },
    { group: "Bedroom", name: "King size bed",    type: "bed",     size: [1.50, 2.00, 1.00], mattressTop: 0.50, color: "#b9c4cc", estimated: true },
    { group: "Bedroom", name: "Bedside table",    type: "drawers", size: [0.45, 0.40, 0.55], drawers: 2, color: "#ece8e0", estimated: true },
    { group: "Bedroom", name: "Small bedside table", type: "drawers", size: [0.35, 0.30, 0.45], drawers: 1, color: "#ece8e0", estimated: true },
    { group: "Bedroom", name: "Double wardrobe",  type: "box",     size: [1.00, 0.60, 2.00], color: "#e2dccf", estimated: true },
    { group: "Bedroom", name: "Chest of drawers", type: "drawers", size: [0.80, 0.45, 0.80], drawers: 4, color: "#ece8e0", estimated: true },
    { group: "Living",  name: "Sofa (3 seat)",type: "sofa",    size: [2.00, 0.90, 0.85], seat: 0.45, color: "#7d8b99", estimated: true },
    { group: "Living",  name: "Sofa (2 seat)",type: "sofa",    size: [1.60, 0.90, 0.85], seat: 0.45, color: "#7d8b99", estimated: true },
    // Corner sofas: size is the whole L (width along the back, depth to the end of the corner
    // section); seatDepth is how deep each arm of the L is. side = where the corner section is
    // as you face the sofa from the front.
    { group: "Living",  name: "Corner sofa (corner on the left)",  type: "cornerSofa", size: [2.40, 1.80, 0.85], seatDepth: 0.90, side: "left",  seat: 0.45, color: "#7d8b99", estimated: true },
    { group: "Living",  name: "Corner sofa (corner on the right)", type: "cornerSofa", size: [2.40, 1.80, 0.85], seatDepth: 0.90, side: "right", seat: 0.45, color: "#7d8b99", estimated: true },
    { group: "Living",  name: "Armchair",        type: "sofa",    size: [0.85, 0.85, 0.90], seat: 0.45, color: "#8f8a7d", estimated: true },
    { group: "Living",  name: "Coffee table",     type: "desk",    size: [1.00, 0.55, 0.45], color: "#a8865f", estimated: true },
    { group: "Living",  name: "TV unit",          type: "box",     size: [1.50, 0.40, 0.50], color: "#5a5048", estimated: true },
    { group: "Dining and office", name: "Dining table (4 seats)", type: "desk", size: [1.20, 0.80, 0.75], color: "#a8865f", estimated: true },
    { group: "Dining and office", name: "Dining chair",  type: "chair", size: [0.45, 0.50, 0.90], seat: 0.46, color: "#6b5a48", estimated: true },
    { group: "Dining and office", name: "Desk",          type: "desk",  size: [1.20, 0.60, 0.74], color: "#c8a97e", estimated: true },
    { group: "Dining and office", name: "Office chair",  type: "chair", size: [0.65, 0.65, 1.10], seat: 0.48, color: "#33373b", estimated: true },
    { group: "Storage", name: "Bookcase (tall)",  type: "shelf",   size: [0.80, 0.28, 2.02], grid: [1, 6], color: "#f3f1ec", estimated: true },
    { group: "Storage", name: "Kallax 2x4",       type: "shelf",   size: [0.77, 0.39, 1.47], grid: [2, 4], color: "#f3f1ec", estimated: true },
    { group: "Storage", name: "Kallax 2x2",       type: "shelf",   size: [0.77, 0.39, 0.77], grid: [2, 2], color: "#f3f1ec", estimated: true },
    { group: "Kitchen and utility", name: "Washing machine", type: "box", size: [0.60, 0.60, 0.85], color: "#f4f4f2", estimated: true },
    { group: "Kitchen and utility", name: "Tumble dryer",    type: "box", size: [0.60, 0.60, 0.85], color: "#f4f4f2", estimated: true },
    { group: "Kitchen and utility", name: "Fridge freezer",  type: "box", size: [0.60, 0.65, 1.80], color: "#e8eaec", estimated: true },
  ],

  // ------------------------------------------------------------------
  // 10. Walk-through mode (first person).
  // ------------------------------------------------------------------
  walk: {
    eyeHeight: 1.64,   // camera height above the floor: eyes of a 5 ft 9 in (1.75 m) person, about 11 cm below the top of the head
    radius:    0.20,   // half your body width, for bumping into walls and furniture
    maxStep:   0.25,   // highest step you walk up without noticing (stairs, thresholds)
    speed:     1.4,    // walking speed in m/s (hold Shift for double)
    // Where you start: just inside the hall from the porch, looking towards the kitchen and stairs
    start: { level: "ground", x: "inL + 1.00", y: "inFront + 0.15", facing: "rear" },
  },

  // Later phases add: radiators, sockets.
};
