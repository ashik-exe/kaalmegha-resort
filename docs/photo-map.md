# Kaalmegha — verified photo map

Source of truth: `.audit/contact.jpg` (48 thumbnails, numbered 0–47) read visually on 2025-11-16.
**Many filenames are wrong.** Trust the "Actually shows" column, never the filename.

| # | File | Actual size | Actually shows |
|---|------|-------------|----------------|
| 0 | about/aerial-view.jpg | 570×321 | Aerial: grounds, lawns, buildings, winding water |
| 1 | about/hero-forest.jpg | 570×380 | Large villa, lawn, outdoor seating |
| 2 | about/luxury-forest.jpg | 570×418 | Overhead pool + buildings + lawn |
| 3 | about/open-air-jacuzzi.jpg | 570×380 | Pool with shallow spa, handrails, greenery |
| 4 | about/pool-wilderness.jpg | 570×321 | Pool + landscaping seen across water |
| 5 | amenities/archery.jpg | 370×230 | Group at archery target on lawn |
| 6 | amenities/boating.jpg | 370×230 | Paddle boat on pond beside villa |
| 7 | amenities/children-playground.jpg | 370×185 | Swings + blue slide |
| 8 | amenities/cycling.jpg | 370×230 | Two women cycling on shaded path |
| 9 | amenities/fishing.jpg | 370×230 | People seated under umbrella by villa (**no fishing visible**) |
| 10 | amenities/football.jpg | 345×230 | Goal + ball on lawn |
| 11 | amenities/golf.jpg | 370×230 | Putting on small green |
| 12 | amenities/hiking.jpg | 370×230 | Dirt trail through dense greenery |
| 13 | amenities/horse-riding.jpg | 345×230 | **Chef teaching children to cook — no horse** |
| 14 | amenities/kayaking.jpg | 370×230 | Kayaks on pond |
| 15 | amenities/tennis.jpg | 370×230 | Tennis court |
| 16 | dining/dining-atmosphere-1.jpg | 779×734 | Dining room, wood tables, woven pendants |
| 17 | dining/dining-atmosphere-2.jpg | 1040×780 | Second dining-room view |
| 18 | dining/dining-hero.jpg | **1800×1200** | Chef + two children at kitchen counter |
| 19 | events/birthday.jpg | 570×428 | Night birthday display, balloons, sign |
| 20 | events/corporate.jpg | 570×380 | Outdoor event seating, coloured chair covers |
| 21 | events/destination-wedding.jpg | 570×380 | Decorated ceremony canopy |
| 22 | events/dining-buffet.jpg | 370×247 | Overhead buffet spread |
| 23 | events/rainy-season.jpg | 570×295 | Poolside in rain, **Bengali text burnt into image** |
| 24 | events/wedding-lawn.jpg | 570×570 | **Promotional graphic** with headline text |
| 25 | gallery/aerial-forest.jpg | **1600×1200** | Villa exterior beside pool (**not aerial**, phone watermark) |
| 26 | gallery/bedroom-interior.jpg | **1600×1068** | **Bathroom** (toilet, basin, mirror, shower) |
| 27 | gallery/cottage-evening.jpg | **1600×1066** | **Covered balcony over treetops** (rocking chair) — most atmospheric shot |
| 28 | gallery/forest-canopy.jpg | **1600×1067** | **Villa + lawn + umbrella — the hero scene** |
| 29 | gallery/garden-walkway.jpg | 1280×720 | Thatched wooden garden shelter by path |
| 30 | gallery/lounge-living.jpg | **1600×1066** | Villa exterior + lawn + seating (pergola framing) |
| 31 | gallery/night-pool.jpg | 1024×872 | **Indoor music gathering — not a pool** |
| 32 | gallery/pool-side-day.jpg | **1600×1066** | **Bedroom** |
| 33 | gallery/resort-gate-lawn.jpg | **1600×1066** | Villa lawn, lounge chairs, shade structure |
| 34 | gallery/terrace-chairs.jpg | **1600×1068** | **Interior stair landing** |
| 35 | gallery/villa-deck.jpg | **1600×1066** | **Bedroom**, pink bed |
| 36 | gallery/wood-cottage.jpg | 1280×720 | Group making music indoors |
| 37 | villas/deluxe-1.jpg | 750×500 | Bedroom, double bed |
| 38 | villas/deluxe-2.jpg | 750×500 | Lawn, coloured lounge chairs, shade structure |
| 39 | villas/luxury-1.jpg | 666×500 | Interior staircase/landing |
| 40 | villas/luxury-2.jpg | 870×489 | Bedroom, pink bed |
| 41 | villas/luxury-3.jpg | 750×500 | Pool + landscaping + small pavilion |
| 42 | villas/presidential-1.jpg | 870×489 | Large villa exterior, garden path, lawn |
| 43 | villas/presidential-2.jpg | 750×500 | Villa behind white entrance gate |
| 44 | villas/royal-villa-1.jpg | 750×500 | Villa among trees and planting |
| 45 | villas/royal-villa-2.jpg | 870×489 | Villa + lawn + garden, seating foreground |
| 46 | villas/super-luxury-1.jpg | 749×500 | Villa compound behind fence, pool |
| 47 | villas/super-luxury-2.jpg | 749×500 | Two-storey villa exterior |

## Resolution tiers
- **Native ≥1600px (hero / full-bleed only):** 18, 25, 26, 27, 28, 30, 32, 33, 34, 35
- **Usable in bounded cards (750–1280px):** 29, 31, 36, 37, 38, 40, 41, 42, 44, 45, 46, 47, 16, 17
- **Thumbnails only (≤570px):** 0–4, 19–24, 39, 43
- **Amenities (345–370px):** 5–15 — never above ~360px CSS width

## Never use
- 13 `horse-riding.jpg` and 9 `fishing.jpg` — subject does not match the label.
- 23 `rainy-season.jpg` (burnt-in text), 24 `wedding-lawn.jpg` (promo graphic).
- 25 `aerial-forest.jpg` and any phone watermarks uncropped.

## Current hero
`gallery/forest-canopy.jpg` (native 1600×1067) → graded → `public/media/hero-forest*`.
Desktop: 1600×1067 → 1600/1200/900. Mobile: 900×900 crop at +350+167 → 800/640/480.
Grade: `-modulate 100,86,100 -brightness-contrast -2x4 -fill '#132a20' -colorize 3 -unsharp 0x0.7+0.7+0.02`
