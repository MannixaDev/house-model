# Fetty Place 3D house model

## Goal
Build an accurate, interactive 3D model of our new house (1 Fetty Place, Two Locks, Cwmbran) so we can plan rooms and furniture before moving in. Accuracy of dimensions matters more than visual polish.

## Working rules
- Always ask for explicit confirmation before creating, editing, deleting or overwriting any file.
- Never use em dashes or en dashes in any output; use colons, commas, "to" or plain hyphens.
- The main HTML file must be called `index.html`.
- All measurements live in ONE data file (`house.json` or `house.js`), in metres. Never hard-code dimensions in rendering code. We will correct figures after measuring in person, so they must be easy to change.
- Mark every assumed or estimated value in the data file with an `"estimated": true` flag (or a comment) so we know what to check.

## Tech
- Three.js, plain JavaScript, runnable by opening `index.html` (or a simple Vite dev server if needed).
- Desktop and mobile friendly.

## The house
3-bed end of terrace, two storeys. Total about 72.3 sq m (ground 36.9, first 35.5).
Source floorplan: https://media.rightmove.co.uk/dir/property-floorplan/00785f854/94465203/00785f854f8fad14b57a77b4188a4d86.jpeg (also saved as `floorplan.jpeg` in this folder if present; use it as the reference for layout).

Footprint is roughly 5.95m wide x 6.9m deep, plus a small front porch/hall projection of about 0.85m on the left.
Coordinate system: origin at the rear left corner as drawn on the floorplan, x to the right, y towards the front of the house, z up. "Left" and "right" below mean as drawn on the floorplan (front of house at the bottom).
Ceiling height: assume 2.4m (estimated).

### Ground floor (official room sizes from floorplan)
- Kitchen: 4.90m x 2.71m. Left side, rear. Window and back door in the rear wall. Washer and dryer space.
- Living room: 6.38m x 2.86m. Right side, full depth of the house. French doors in the rear wall, window in the front wall.
- Hall: left side, front, with front door in a uPVC porch projecting forward.
- Stairs: between the hall/kitchen and living room, rising from the front towards the back.
- No downstairs WC.

### First floor (official room sizes from floorplan)
- Bathroom: 1.84m x 2.30m. Rear left. Window in rear wall. Bath with electric shower, toilet, pedestal basin.
- Bedroom 2: 2.00m x 3.37m. Rear right. Window in rear wall (long wall). Door in the front left corner from the landing.
- Bedroom 1 (main): 4.29m max x 2.93m. Front right. Window in front wall. Door from landing at the rear. A bulkhead/cupboard over the stairs takes a corner.
- Bedroom 3 (Jack's office): 3.36m long x 1.82m wide. Front left. Window in the front (short) wall, about 1.05m wide, starting about 0.5m from the left wall. Door from the landing at the rear right. A cupboard over the stairs on the right-hand wall, roughly 0.9m to 1.6m from the front wall (estimated).
- Landing: between bathroom/bedroom 2 and bedrooms 1/3, with the boiler cupboard on the left by the bathroom.
- Loft: part boarded, with ladder.

## Furniture: Jack's office (Bedroom 3), layout "Option A"
All along the LEFT long wall (the floorplan's left; the outside gable wall, estimated), in this order from the window end towards the door:
1. Desk: 140cm long x 80cm deep x 74cm high, one end against the window wall. Two 27" monitors. Office chair facing the wall.
2. Chest of drawers: 108cm wide x 50cm deep (height to confirm).
3. IKEA Kallax 2x2: 77cm x 77cm x 40cm deep.
Total 3.25m of a 3.36m wall: only about 11cm spare. Chair clearance about 1.02m.
Standing in the doorway, this wall is on your RIGHT. Seated at the desk, the window is on your left.
Feature: dark green wall behind the desk (optional).

## Features (build in this order, one phase at a time, and check with me after each)
1. House shell from the data file: walls, floors, doors, windows, stairs, both floors. Orbit camera. Toggle ground floor / first floor / both (hide the upper floor and roofs to see inside).
2. Top-down 2D plan view with room names and dimensions, matching the floorplan.
3. Furniture defined in the data file (name, size, position, rotation, colour). Add the Bedroom 3 office layout above.
4. Walk-through mode: first-person view at eye height (1.7m), WASD/arrow keys and touch controls, with collision on walls.
5. Drag furniture around in plan view with snapping to walls, plus a warning if anything overlaps or blocks a door swing.
6. Measuring tool: click two points to show the distance.

## Things we still need to measure in person
Ceiling height, exact wall lengths in Bedroom 3, radiator positions, window sill heights and widths, socket positions, the over-stairs cupboard size, and the drawers' height.
