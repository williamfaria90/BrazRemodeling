// ===== Braz Remodeling – Gallery data =====
// Add one line per photo. Categories: bathrooms, kitchens, flooring, backsplash,
// trim, closets, drywall, outdoor, fireplaces
// Before/after: add  before: 'images/gallery/xxx-before.jpg'
// Wide merged image (before/during/after): add  wide: true
// Video: { video: 'videos/xxx.mp4?v=2', src: 'images/gallery/xxx-poster.jpg', cat: 'bathrooms', title: '...' }
// Project: add  project: 'id'  and list the project in GALLERY_PROJECTS below
// Example:
// { src: 'images/gallery/bath-01.jpg', cat: 'bathrooms', title: 'Walk-in shower – Sarasota' },
// { src: 'images/gallery/kit-01-after.jpg', before: 'images/gallery/kit-01-before.jpg', cat: 'kitchens', title: 'Kitchen remodel' },
window.GALLERY = [
  // ---- Job 16: Tub & shower remodel (cement board to finished tile) ----
  { src: 'images/gallery/bath06-after.jpg', before: 'images/gallery/bath06-before.jpg', project: 'bath06', cat: 'bathrooms', title: 'Cement board to finished tile' },
  { video: 'videos/bath06.mp4?v=2', src: 'images/gallery/bath06-video-poster.jpg', project: 'bath06', cat: 'bathrooms', title: 'Tub & shower remodel – video' },

  // ---- Job 15: Outdoor fireplace & TV media wall ----
  { video: 'videos/fireplace02.mp4?v=2', src: 'images/gallery/fireplace02-poster.jpg', project: 'fireplace02', cat: 'fireplaces', title: 'Outdoor fireplace & media wall – video' },

  // ---- Job 14: Tile flooring (from highlights reel) ----
  { src: 'images/gallery/flooring01.jpg?v=2', wide: true, project: 'flooring01', cat: 'flooring', title: 'Tile flooring – balcony & terrace' },
  { src: 'images/gallery/flooring01-floor-after.jpg', before: 'images/gallery/flooring01-floor-before.jpg', project: 'flooring01', cat: 'flooring', title: 'Floor prep to polished large-format porcelain' },

  // ---- Job 13: Master bathroom full remodel ----
  { src: 'images/gallery/bath05-before-during-after.jpg', wide: true, project: 'bath05', cat: 'bathrooms', title: 'Master bathroom full remodel – before, during & after' },
  { src: 'images/gallery/bath05-room-after.jpg', before: 'images/gallery/bath05-room-before.jpg', project: 'bath05', cat: 'bathrooms', title: 'Whole room – pink tub & old vanity to walk-in shower & double vanity' },
  { src: 'images/gallery/bath05-shower-after.jpg', before: 'images/gallery/bath05-shower-during.jpg', project: 'bath05', cat: 'bathrooms', title: 'Shower – waterproofing stage to finished onyx-look tile & bench' },
  { src: 'images/gallery/bath05-niche.jpg', project: 'bath05', cat: 'bathrooms', title: 'Double shower niche with green hex mosaic' },

  // ---- Job 12: Mosaic tile backsplash ----
  { src: 'images/gallery/backsplash04.jpg', wide: true, project: 'backsplash04', cat: 'backsplash', title: 'Mosaic tile backsplash' },

  // ---- Job 11: Glass tile backsplash ----
  { src: 'images/gallery/backsplash03.jpg', wide: true, project: 'backsplash03', cat: 'backsplash', title: 'Glass tile backsplash' },

  // ---- Job 10: Subway tile backsplash ----
  { src: 'images/gallery/backsplash02.jpg', wide: true, project: 'backsplash02', cat: 'backsplash', title: 'Subway tile backsplash' },

  // ---- Job 9: Herringbone kitchen backsplash ----
  { src: 'images/gallery/backsplash01.jpg', wide: true, project: 'backsplash01', cat: 'backsplash', title: 'Herringbone kitchen backsplash' },

  // ---- Job 8: Spa bathroom – freestanding tub ----
  { src: 'images/gallery/bath04.jpg', wide: true, project: 'bath04', cat: 'bathrooms', title: 'Spa bathroom with freestanding tub' },

  // ---- Job 7: Fireplace tile surround ----
  { src: 'images/gallery/fireplace01.jpg?v=3', wide: true, project: 'fireplace01', cat: 'fireplaces', title: 'Fireplace tile surround – front & side views' },

  // ---- Job 6: Master bathroom – double walk-in shower ----
  { src: 'images/gallery/bath03-before-after.jpg', wide: true, project: 'bath03', cat: 'bathrooms', title: 'Master bathroom – before & after' },
  { src: 'images/gallery/bath03-after.jpg', before: 'images/gallery/bath03-before.jpg', project: 'bath03', cat: 'bathrooms', title: 'Tub & old shower to double walk-in shower' },

  // ---- Job 5: Custom walk-in pantry ----
  { src: 'images/gallery/closet01-before-during-after.jpg?v=2', wide: true, project: 'closet01', cat: 'closets', title: 'Custom walk-in pantry – before, during & after' },

  // ---- Job 4: Bathroom remodel – glass door, pebble shower floor, new vanity ----
  { src: 'images/gallery/bath02-before-after.jpg?v=2', wide: true, project: 'bath02', cat: 'bathrooms', title: 'Bathroom remodel – before & after' },
  { src: 'images/gallery/bath02-after.jpg', before: 'images/gallery/bath02-before.jpg', project: 'bath02', cat: 'bathrooms', title: 'Shower with sliding glass door & pebble floor' },
  { video: 'videos/bath02.mp4?v=2', src: 'images/gallery/bath02-video-poster.jpg', project: 'bath02', cat: 'bathrooms', title: 'Bathroom remodel – before & after video' },

  // ---- Job 3: Bathroom – tub-to-shower conversion ----
  { src: 'images/gallery/bath01-before-during-after.jpg?v=2', wide: true, project: 'bath01', cat: 'bathrooms', title: 'Bathroom remodel – before, during & after' },
  { src: 'images/gallery/bath01-after.jpg', before: 'images/gallery/bath01-before-aligned.jpg', project: 'bath01', cat: 'bathrooms', title: 'Tub-to-shower conversion' },
  { video: 'videos/bath01.mp4?v=2', src: 'images/gallery/bath01-video-poster.jpg', project: 'bath01', cat: 'bathrooms', title: 'Bathroom remodel – video walkthrough' },

  // ---- Job 1: Kitchen & flooring remodel ----
  { src: 'images/gallery/kitchen01-before-during-after.jpg?v=2', wide: true, project: 'kitchen01', cat: 'kitchens', title: 'Kitchen & flooring remodel – before, during & after' },
  { video: 'videos/kitchen01-after.mp4?v=2', src: 'images/gallery/kitchen01-video-poster.jpg', project: 'kitchen01', cat: 'kitchens', title: 'Kitchen & flooring remodel – video walkthrough' },

  // ---- Job 2: Interior painting ----
  { video: 'videos/painting01.mp4?v=2', src: 'images/gallery/painting01-poster.jpg', project: 'painting01', cat: 'drywall', title: 'Interior painting – floors, stairs & railings fully protected' },
];

// Projects (newest first). Each photo/video above points to one with  project: 'id'
window.GALLERY_PROJECTS = [
  // Display order = order below (best first)
  { id: 'bath03',     cat: 'bathrooms', title: 'Master Bathroom – Double Walk-in Shower', desc: 'Garden tub and framed shower replaced by a double walk-in shower: large-format marble-look tile, hex mosaic floor, built-in bench, two rain showers and brushed gold fixtures.' },
  { id: 'bath06', cat: 'bathrooms', title: 'Tub & Shower Remodel', desc: 'Tub surround taken from bare cement board to vertical handmade-look tile with matte black fixtures — clean lines, crisp grout and a bright, modern finish.' },
  { id: 'kitchen01',  cat: 'kitchens',  title: 'Kitchen & Flooring Remodel', desc: 'Subfloor rebuilt, new wood-look flooring, white shaker cabinets, stainless appliances and tile backsplash.' },
  { id: 'closet01',   cat: 'closets',   title: 'Custom Walk-in Pantry',      desc: 'Built-in shelving, black base cabinets with brass hardware, a new countertop and a patterned tile backsplash.' },
  { id: 'bath05',     cat: 'bathrooms', title: 'Master Bathroom – Full Remodel', desc: 'Pink garden tub and dated vanity replaced with a walk-in shower (onyx-look accent wall, hex mosaic floor, built-in bench and niches), a new double vanity with makeup desk, and wood-look flooring.' },
  { id: 'flooring01', cat: 'flooring',  title: 'Tile Flooring', desc: 'Large-format porcelain on balconies and terraces — level, clean and built for Florida living.' },
  { id: 'bath01',     cat: 'bathrooms', title: 'Tub-to-Shower Conversion',   desc: 'Old tub removed, full waterproofing, built-in niches, scallop tile walls, rain shower and sliding glass door.' },
  { id: 'bath04',     cat: 'bathrooms', title: 'Spa Bathroom – Freestanding Tub', desc: 'Pink herringbone feature wall, marble-look porcelain walls and floor, freestanding soaking tub with floor-mounted black faucet, LED-lit niche and black towel warmer.' },
  { id: 'fireplace02', cat: 'fireplaces', title: 'Outdoor Fireplace & TV Media Wall', desc: 'Custom media wall on a screened lanai: dark large-format tile, stacked stone sides, recessed TV and a linear electric fireplace.' },
  { id: 'fireplace01', cat: 'fireplaces', title: 'Fireplace Tile Surround', desc: 'Fireplace surround finished in arabesque glass mosaic tile with a metallic accent, a new electric fireplace insert and clean, finished edges.' },
  { id: 'bath02',     cat: 'bathrooms', title: 'Bathroom Remodel',           desc: 'New shower with sliding glass door and pebble floor, wall panels, new vanity and LED mirror.' },
  { id: 'backsplash04', cat: 'backsplash', title: 'Mosaic Tile Backsplash', desc: 'Vertical linear mosaic in glass and stone tones behind the cooktop, with under-cabinet lighting and outlet strips for a clean, uninterrupted wall.' },
  { id: 'backsplash03', cat: 'backsplash', title: 'Glass Tile Backsplash', desc: 'Aqua glass subway tile from countertop to ceiling around the window and range hood, paired with white countertops and wood shaker cabinets.' },
  { id: 'backsplash01', cat: 'backsplash', title: 'Herringbone Kitchen Backsplash', desc: 'Glossy white herringbone tile from countertop to ceiling, with rustic floating wood shelves on black brackets.' },
  { id: 'backsplash02', cat: 'backsplash', title: 'Subway Tile Backsplash', desc: 'Classic white beveled subway tile running up behind a glass chimney hood, with clean cuts around outlets and cabinets.' },
  { id: 'painting01', cat: 'drywall',   title: 'Interior Painting',          desc: 'Interior painting with floors, stairs and railings fully protected from start to finish.' },
];

window.GALLERY_CATEGORIES = [
  { id: 'all',        label: 'All' },
  { id: 'bathrooms',  label: 'Bathrooms' },
  { id: 'kitchens',   label: 'Kitchens' },
  { id: 'closets',    label: 'Closets & Built-ins' },
  { id: 'fireplaces', label: 'Fireplaces' },
  { id: 'backsplash', label: 'Backsplash' },
  { id: 'drywall',    label: 'Drywall & Painting' },
  { id: 'flooring',   label: 'Tile & Flooring' },
  { id: 'trim',       label: 'Trim & Doors' },
  { id: 'outdoor',    label: 'Outdoor Living' },
];
