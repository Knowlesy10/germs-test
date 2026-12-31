# Map Fundamentals — The Quality Checklist

Every arena in Germs must pass the **hard gates** and score at least **30 / 36** on the
**scored criteria** (with no criterion below 2) before it is considered finished.
This document is the single source of truth for map review. It applies to every map,
new or existing, including `maps/hospital.js` and `maps/petri.js`.

The goal is not "a nice backdrop with platforms." A Worms-style map is a ruleset:
it decides where germs can stand, what they can see, what can hit them, where they
are safe, and what disappears when it gets hit. Flow is the sum of those rules.

---

## 0. How to use this checklist

1. **Paper pass (design):** sketch the tiers, routes, cover arcs and the contested
   centre on a 1:1 screenshot or coordinate grid before writing drawing code.
2. **Measurement pass (tools/console):** standable-surface scan, spawn heights,
   distance checks, vertical bands. Numbers, not impressions.
3. **Live pass (browser):** one 1v1 and one 3v3, plus a 10-crater stress run.
   Walk the map using only move + jump; try to cross the centre and come back;
   try every weapon from every tier.
4. **Record the result** in the scorecard at the bottom, with date and map name.

A hard-gate failure is a **no-ship** regardless of score.

---

## 1. Reference numbers (derive from `config.js` — re-check if tuning changes)

These are the physical limits every map must be designed against.

| Constant | Value | Design consequence |
|---|---|---|
| Arena | 2880 × 1620 | 16:9 world, camera view 1920 × 1080 |
| Waterline | `WATER_Y = 1525` | 95 px liquid band at the bottom |
| Gravity | 0.27 px/frame² | — |
| Move speed | 1.9 px/frame → **~114 px/s** | ~2850 px per 25 s turn, before jumps; crossing the map on foot is expensive |
| Jump speed | −7.8 → **~113 px max rise** | Design step-ups ≤ **100 px**; anything taller is a wall |
| Jump horizontal | 3.4 px/frame | Flat gap clearance ~196 px theoretical; treat **~150 px** as the safe max gap |
| `MAX_STEP_HEIGHT` | 16 px | Small lips are auto-stepped; don't rely on them as obstacles |
| Germ | radius 17, diameter 34, headroom 48 | Ledges and tunnels need ≥ 48 px vertical clearance |
| Turn limit | 25 s | Every intended reposition should finish in one turn |
| Spawn zones | left 70..1330, right 1550..2810 | 110 px centre buffer on each side |
| Crater radii | 22, 24, 28, 50, 56, 60, 72, 86, 90 | One Soap Bar (90) or Mega-Sneeze (86) erases an entire small prop |
| Damage radii | 48 – 165 | Sneeze Blast reaches 165 px; airstrike mist radius 72 for 6 s |
| Ranged reach | glob/arc full width; Bleach Sniper 1850 | Long lanes are always available; cover must exist |
| Bio-Gel Bridge | span 170, thickness 12 | Can bridge ~170 px gaps only; cannot fix a 450 px chasm |
| Sanitizer Strike | 5 drops across 176 px, 6 s linger | Open flat spawns are free targets |
| Teleport | 2 charges | Cannot be the intended return route for a one-way drop |

**Derived design constants**

- **Tier separation:** ≥ 130 px (more than a jump) so tiers are connected by routes
  and steps, not by hopping.
- **Max climbable step:** ≤ 100 px.
- **Safe gap:** ≤ 150 px.
- **Min platform mass:** a platform smaller than ~(crater radius + 40 px) in every
  dimension is a "one-hit delete" and must have a sibling platform or fallback
  surface underneath/adjacent.

---

## 2. Core vocabulary

- **Tier / band:** a horizontal layer of designed standing surfaces at a consistent
  height (low, mid, high, overhead).
- **Deck:** one contiguous standable surface.
- **Step / route:** how a germ moves from one deck to another (step ≤ 100 px,
  ramp, gap ≤ 150 px).
- **Cover:** solid geometry above or beside a deck that blocks a class of attack
  (descending fire, airstrike lane, horizontal fire from the enemy half).
- **Lane:** a clear line of fire.
- **Mass:** how much terrain a deck can lose before it stops being a deck.
- **Pocket:** a small defensible area with limited entrances (cover + choke).
- **Anchor:** a map feature that pulls both teams toward it (hill, bridge, island).

---

## 3. Hard gates (binary — any failure = no-ship)

### G1. Valid, stable spawns
Every spawn passes `isValidSpawnX`, sits on a designed (not accidental) surface,
has ≥ 48 px headroom, ≥ 34 px of footing, and is at least 60 px clear of the
water at match start. Spawns must be reachable from that team's own decks via
the designed route network.

### G2. Three real tiers per team
Each team's half contains designed standing surfaces in at least **three distinct
bands** (low / mid / high) plus at least one **overhead or covered level**.
- Adjacent bands are separated by ≥ 130 px.
- The highest designed deck sits ≥ 550 px above the waterline (top edge y ≤ 975).
- The lowest designed deck sits within 200 px of the waterline (y ≥ 1325) — water
  must be a live threat, not scenery.
- Nothing standable is "accidental": privacy-screen tops, balloon clusters and TV
  mounts either become intentional decks or stop being solid.

### G3. Mirrored fairness
Pair every left-half design surface with its right-half counterpart. For each
pair: elevation difference ≤ 24 px, cover equivalent (same attack classes
blocked), and distance from centre equivalent (≤ 60 px difference). Visual and
thematic props may be asymmetric; **play geometry may not**. The test is not
"same art" but "same advantages."

### G4. Contested centre, reachable both ways
A central anchor exists within 360 px of x = 1440 (bridge, hill, island, raised
deck or gap-jump feature). Both teams can reach it from their mid-tier within
one turn (≤ 25 s) using move + jump only. Every intended route segment is
reversible within one turn without consumables: no one-way drops as the only
connection between halves.

### G5. No naked spawns
Every team has at least one spawn with overhead/lateral cover against the
Sanitizer Strike and plunging fire, and at least one open high perch. No spawn
is completely exposed from directly above. Cover may be destructible, but it
must exist at match start.

### G6. Collision honesty
Solid terrain is readable as solid. In this engine `isSolid` is canvas alpha > 128,
so any opaque decoration is collider:
- No solid geometry thinner than 8 px unless it is a deliberate, visible rail.
- No accidental solid clusters (balloons, TV arms, unindicated shells) that
  swallow projectiles.
- Every visually solid prop is at least mostly solid; every visually transparent
  or background element is non-solid.
- No invisible walls, no "walk-through" art that looks solid.

---

## 4. Scored criteria (12 criteria × 0–3 = 36)

Anchors: **3** = exemplar, **2** = solid/passing, **1** = present but flawed,
**0** = absent or broken. Average partial credit when in between.

### C1. Verticality & tiering
The map uses its vertical space deliberately; each tier has a different job and
a different risk/reward.
- **3:** 3–4 clearly readable bands, each reachable, each with a purpose. High =
  range but exposed and drop-dangerous; mid = main fighting floor; low = cover,
  risk near water. Overhead level offers real shelter. Dead zone above gameplay
  ≤ 20% of arena height.
- **2:** Three usable bands, minor dead space or one band underused.
- **1:** Two bands, or a third exists only as an isolated prop.
- **0:** Essentially one plane; most of the arena height is unused.

### C2. Fairness & balance
Both teams get equal advantages; the map is not decided at spawn.
- **3:** Symmetric or mirrored geometry: equal tier access, equal cover, equal
  route length to the centre and to high ground. No first-player/first-shot
  imbalance.
- **2:** Mirrored elevations with small cover differences; all spawns within
  one tier step of each other.
- **1:** Measurable height or cover skew (e.g. 100–200 px average height gap);
  one team has a safer perch.
- **0:** Spawn elevation spread > 250 px on one side, or one team starts with a
  clear structural advantage (safe high ground, extra cover, shorter route).

### C3. Routing & connectivity
The map has multiple ways to get around and every route respects the movement kit.
- **3:** At least two routes between any two major decks; routes are reversible;
  vertical connections use steps ≤ 100 px or ramps; no gap > 150 px requires a
  consumable. A player can reach the centre and return within one turn.
- **2:** One or two clearly defined routes, all reversible, minor gaps that the
  kit can handle.
- **1:** Routes exist inside each half but crossing to the other half is awkward
  or one-way; some steps exceed jump height.
- **0:** Islands with no crossing, or a single one-way route; walking cannot
  reach the contested area.

### C4. Cover, exposure & risk
Positions vary in safety without any position being invulnerable.
- **3:** Every deck offers a mix of exposed and covered spots; overhangs and
  walls create pockets that block airstrikes, plunging fire and horizontal
  lanes. High ground is exposed from at least two directions; low ground offers
  shelter at the cost of water proximity. No single "safe room" dominates.
- **2:** Most positions have some cover; airstrike has at least one counter per
  team; one dominant spot is manageable.
- **1:** Cover exists but only on one half; spawns mostly exposed.
- **0:** Every spawn and deck flat and open to everything; airstrikes/lobbed
  shots have no answer.

### C5. Contested centre
There is a reason to leave your wing, and both teams can contest it.
- **3:** A memorable central anchor (bridge, hill, raised deck, island) with
  multiple approach angles from both teams, meaningful risk to holding it, and
  clear reward. It is the natural focus of the match.
- **2:** A centre that is reachable and worth contesting, though one team has a
  slightly easier approach.
- **1:** Centre is empty but crossable; or centre exists but only one team can
  reach it early.
- **0:** No centre gameplay at all; the map is two disconnected camps.

### C6. Destructible mass & evolution
Craters deform the map instead of deleting it. Terrain should evolve.
- **3:** Decks are thick masses that survive several standard craters and open
  new paths/tunnels/hazards as they erode. Never does one standard hit remove a
  team's only floor. Collapses are readable and survivable with a nearby
  fallback surface. 10-crater stress run leaves the map more interesting.
- **2:** Decks generally survive; one or two fragile props have backups nearby.
- **1:** Several spawn platforms can be erased by a single crater and drop
  their occupant toward water; minimal fallback surfaces.
- **0:** Platforms are thin one-hit tokens; first successful hit decides the
  game; or terrain cannot be meaningfully deformed.

### C7. Weapon-kit compatibility
The geometry activates the whole roster; no weapon is pointless.
- **3:** Long sightlines for lances, arcing space and varied slopes for globs and
  grenades, bowls/backstops for bounces, flat pockets for mines/soap, sheltered
  pockets that reward sneeze/melee, reachable unoccupied decks for teleport/bio-gel,
  and overhangs that answer the airstrike. Melee-adjacent decks exist.
- **2:** Most weapon classes have a natural use; one or two are situational.
- **1:** Mostly arc weapons and airstrikes are viable; direct/close tools rarely
  matter.
- **0:** One weapon class dominates the map; the rest are useless.

### C8. Readability: solid vs decoration
Players can tell at a glance what they can stand on and what they can shoot through.
- **3:** Strong foreground silhouette against a calmer, blurred backdrop; solid
  surfaces have clear tops; decoration is obviously non-solid or clearly
  collidable; spawn positions read cleanly; no collider surprises.
- **2:** Clear overall, one or two visually ambiguous elements.
- **1:** Clutter competes with play surfaces, or some fine art is solid without
  reading as such.
- **0:** Collision surprises everywhere; backdrop and play layer are hard to
  separate.

### C9. Spawn hygiene & opening
The first turn offers real choices and no unfair opening shots.
- **3:** Each team starts with at least one covered and one exposed spawn, tier
  variety within the starting positions, equal total cover, and no spawn visible
  to an immediate guaranteed shot from the enemy side. Spawns are spread so one
  cluster bomb cannot hit the whole squad.
- **2:** Spawns are valid and varied with a minor imbalance.
- **1:** Spawns are valid but clustered on one level or mostly exposed.
- **0:** Spawns are invalid, overlap, sit in water-range, or a first-turn
  guaranteed hit exists.

### C10. Scale, tempo & framing
Playable space is sized to movement speed and the turn timer; the camera shows
action, not emptiness.
- **3:** Every spawn is within ~2 turns of the centre; adjacent team positions
  are ≤ ~4 s apart on foot; no walk exceeds the turn limit for important
  rotations. The playable band sits in the camera-friendly middle of the arena;
  less than 20% of the height is above/below playable space.
- **2:** Tempo is fine; some unused framing space.
- **1:** Noticeable dead zones in the camera frame or long dead walks between
  positions.
- **0:** Spawns too far apart to interact within a turn, or the map mostly empty
  space vertically.

### C11. Water & hazard pressure
The hazard is a constant, meaningful threat.
- **3:** Low ground is close enough that knockback, collapses and bad footing
  can genuinely drown a germ; at least one tempting low-risk/reward position
  near the water; hazard is visible and readable; water never unfairly swallows
  a germ at spawn.
- **2:** Water is a real threat on some positions; minimum safe margins hold.
- **1:** Only falling off the map reaches water; spawns and routes are far from
  the hazard.
- **0:** Water is unreachable or purely decorative (or spawns drown instantly).

### C12. Theme & identity
The map is memorable and its props are part of the gameplay, not a skin.
- **3:** The theme produces unique geometry (e.g. trays-over-beds as real
  two-story pockets, a gurney bridge, curtain overhangs) and the layout is
  immediately recognisable. Props obey the "family-friendly" rule.
- **2:** Strong, coherent theme with mostly skin-level props.
- **1:** Generic geometry with a themed paint job.
- **0:** Theme and layout unrelated.

---

## 5. Quick numeric audit recipe

Run against a candidate map (canvas in browser or extracted via terrain scan):

1. **Standable scan:** for each x, walk y from 10 to `WATER_Y`; the first solid
   pixel is a surface candidate. Record y, check headroom (solid above?), footing
   (±10 px x, slope ≤ 18 px), and whether it is a designed deck.
2. **Deck clustering:** group surface candidates into horizontal runs; each run
   is a deck with a top y and x-range.
3. **Tier check:** cluster decks by height with ≥ 130 px separation; list per
   team half. Confirm G2 counts and separation.
4. **Spawn table:** for each intended spawn x, surface y, height above water, tier.
5. **Mirror check:** pair left/right spawns and decks; compute Δheight, Δ|x−1440|.
6. **Reachability:** from each spawn, test move + jump across adjacent decks:
   step-up ≤ 100 px, gap ≤ 150 px, drop any; flag routes with no return edge.
7. **Cover check:** for each spawn, check for solid above within 180 px (airstrike
   cover), and solid toward centre at germ height (lateral cover).
8. **Crater resilience:** simulate r = 90, 86, 72, 60 craters at each deck centre;
   if the deck loses all standable surface within one hit and no fallback deck is
   within jump reach, flag it.
9. **Dead-zone fraction:** height above highest designed deck / 1620; must be ≤ 20%.
10. **Centre:** nearest designed deck to x = 1440, its owner reachability, and
    approach count.

---

## 6. Scorecard

Copy this block per map, per review.

| Field | Value |
|---|---|
| Map | |
| Reviewer / date | |
| Map version / commit | |

### Hard gates (all must be PASS)

| Gate | Result | Notes |
|---|---|---|
| G1 Valid, stable spawns | ☐ | |
| G2 Three real tiers per team | ☐ | |
| G3 Mirrored fairness | ☐ | |
| G4 Contested centre, reversible | ☐ | |
| G5 No naked spawns | ☐ | |
| G6 Collision honesty | ☐ | |

### Score

| # | Criterion | Score /3 | Evidence / notes |
|---|---|---|---|
| C1 | Verticality & tiering | | |
| C2 | Fairness & balance | | |
| C3 | Routing & connectivity | | |
| C4 | Cover, exposure & risk | | |
| C5 | Contested centre | | |
| C6 | Destructible mass & evolution | | |
| C7 | Weapon-kit compatibility | | |
| C8 | Readability: solid vs decoration | | |
| C9 | Spawn hygiene & opening | | |
| C10 | Scale, tempo & framing | | |
| C11 | Water & hazard pressure | | |
| C12 | Theme & identity | | |
| | **Total** | **/36** | Pass = all gates + ≥ 30 + no criterion below 2 |

### Top three blocking issues
1.
2.
3.

---

## 7. Baseline: Hospital Ward (initial snapshot, pre-redesign)

Recorded at the start of the map QC effort. Coordinates from `maps/hospital.js`
drawing data; re-measure after any edit.

| Spawn | x | Surface | Surface y | Height above water | Tier |
|---|---|---|---|---|---|
| Left 1 | 372 | Bed #1 pillow / backrest | ~1080 | ~445 | mid |
| Left 2 | 716 | Overbed tray #1 | 1072 | 453 | mid |
| Left 3 | 1060 | First-aid kit on locker | 1102 | 423 | mid |
| Right 1 | 1656 | Wheelchair seat | 1344 | 181 | low |
| Right 2 | 1974 | Folded clothes | 1262 | 263 | low-mid |
| Right 3 | 2292 | Overbed tray #2 | 1006 | 519 | high |

- Left spawn elevation spread ≈ 30 px; right ≈ 338 px; left averages ~120 px higher.
- Playable spawn band: y 1006–1344 = 338 px = ~21% of arena height.
- Centre: no designed anchor; ~460 px between first usable tops (1060 → 1656), crossing is effectively one-way downhill.
- Cover: no overhead cover over any spawn; privacy screen (x 2122–2188, top 890) is one-sided hard cover for the right team.
- Crater resilience: tray tops are 26 px slabs on 20 px columns; first-aid kit 128×92 — within single-crater delete range.

| Criterion | C1 | C2 | C3 | C4 | C5 | C6 | C7 | C8 | C9 | C10 | C11 | C12 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| Baseline score | 1 | 0 | 1 | 1 | 0 | 1 | 1 | 1 | 1 | 1 | 2 | 3 |

**Baseline total: 13 / 36** — fails G2, G3, G4, G5. Primary blockers: no real
tiering, severe spawn fairness skew, no reachable/contested centre, no cover.

---

*Change this document when the design principles change; re-baseline maps when
`config.js` physical constants change.*
