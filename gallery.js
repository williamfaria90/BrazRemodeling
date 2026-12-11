// ===== Braz Remodeling – Gallery data =====
// Add one line per photo. Categories: bathrooms, kitchens, flooring, backsplash,
// trim, closets, drywall, outdoor, fireplaces
// Before/after: add  before: 'images/gallery/xxx-before.jpg'
// Wide merged image (before/during/after): add  wide: true
// Video: { video: 'videos/xxx.mp4', src: 'images/gallery/xxx-poster.jpg', cat: 'bathrooms', title: '...' }
// Project: add  project: 'id'  and list the project in GALLERY_PROJECTS below
// Example:
// { src: 'images/gallery/bath-01.jpg', cat: 'bathrooms', title: 'Walk-in shower – Sarasota' },
// { src: 'images/gallery/kit-01-after.jpg', before: 'images/gallery/kit-01-before.jpg', cat: 'kitchens', title: 'Kitchen remodel' },
window.GALLERY = [
  // ---- Job 5: Custom walk-in pantry ----
  { src: 'images/gallery/closet01-before-during-after.jpg', wide: true, project: 'closet01', cat: 'closets', title: 'Custom walk-in pantry – before, during & after' },
  { src: 'images/gallery/closet01-after.jpg', project: 'closet01', cat: 'closets', title: 'Walk-in pantry – built-in shelving, black cabinets & patterned tile backsplash' },
  { src: 'images/gallery/closet01-during.jpg', project: 'closet01', cat: 'closets', title: 'Built-in shelves installed, cabinets being finished' },
  { src: 'images/gallery/closet01-before.jpg', project: 'closet01', cat: 'closets', title: 'Before – framing the base cabinets' },

  // ---- Job 4: Bathroom remodel – glass door, pebble shower floor, new vanity ----
  { src: 'images/gallery/bath02-before-after.jpg', wide: true, project: 'bath02', cat: 'bathrooms', title: 'Bathroom remodel – before & after' },
  { src: 'images/gallery/bath02-after.jpg', before: 'images/gallery/bath02-before.jpg', project: 'bath02', cat: 'bathrooms', title: 'Shower with sliding glass door & pebble floor – drag to compare' },
  { video: 'videos/bath02.mp4', src: 'images/gallery/bath02-video-poster.jpg', project: 'bath02', cat: 'bathrooms', title: 'Bathroom remodel – before & after video' },

  // ---- Job 3: Bathroom – tub-to-shower conversion ----
  { src: 'images/gallery/bath01-before-during-after.jpg', wide: true, project: 'bath01', cat: 'bathrooms', title: 'Bathroom remodel – before, during & after' },
  { src: 'images/gallery/bath01-after.jpg', before: 'images/gallery/bath01-before-aligned.jpg', project: 'bath01', cat: 'bathrooms', title: 'Tub-to-shower conversion – drag to compare' },
  { video: 'videos/bath01.mp4', src: 'images/gallery/bath01-video-poster.jpg', project: 'bath01', cat: 'bathrooms', title: 'Bathroom remodel – video walkthrough' },
  { src: 'images/gallery/bath01-during.jpg', project: 'bath01', cat: 'bathrooms', title: 'Waterproofing, built-in niches & shower floor tile' },

  // ---- Job 1: Kitchen & flooring remodel ----
  { src: 'images/gallery/kitchen01-before-during-after.jpg', wide: true, project: 'kitchen01', cat: 'kitchens', title: 'Kitchen & flooring remodel – before, during & after' },
  { video: 'videos/kitchen01-after.mp4?v=2', src: 'images/gallery/kitchen01-video-poster.jpg', project: 'kitchen01', cat: 'kitchens', title: 'Kitchen & flooring remodel – video walkthrough' },
  { src: 'images/gallery/kitchen01-after.jpg', project: 'kitchen01', cat: 'kitchens', title: 'New white shaker cabinets, stainless appliances & tile backsplash' },
  { src: 'images/gallery/kitchen01-before.jpg', project: 'kitchen01', cat: 'kitchens', title: 'Before – original kitchen & living area' },

  // ---- Job 2: Interior painting ----
  { video: 'videos/painting01.mp4?v=2', src: 'images/gallery/painting01-poster.jpg', project: 'painting01', cat: 'drywall', title: 'Interior painting – floors, stairs & railings fully protected' },
];

// Projects (newest first). Each photo/video above points to one with  project: 'id'
window.GALLERY_PROJECTS = [
  { id: 'closet01',   cat: 'closets',   title: 'Custom Walk-in Pantry',      desc: 'Built-in shelving, black base cabinets with brass hardware, a new countertop and a patterned tile backsplash.' },
  { id: 'bath02',     cat: 'bathrooms', title: 'Bathroom Remodel',           desc: 'New shower with sliding glass door and pebble floor, wall panels, new vanity and LED mirror.' },
  { id: 'bath01',     cat: 'bathrooms', title: 'Tub-to-Shower Conversion',   desc: 'Old tub removed, full waterproofing, built-in niches, scallop tile walls, rain shower and sliding glass door.' },
  { id: 'kitchen01',  cat: 'kitchens',  title: 'Kitchen & Flooring Remodel', desc: 'Subfloor rebuilt, new wood-look flooring, white shaker cabinets, stainless appliances and tile backsplash.' },
  { id: 'painting01', cat: 'drywall',   title: 'Interior Painting',          desc: 'Interior painting with floors, stairs and railings fully protected from start to finish.' },
];

window.GALLERY_CATEGORIES = [
  { id: 'all',        label: 'All' },
  { id: 'bathrooms',  label: 'Bathrooms' },
  { id: 'kitchens',   label: 'Kitchens' },
  { id: 'flooring',   label: 'Tile & Flooring' },
  { id: 'backsplash', label: 'Backsplash' },
  { id: 'trim',       label: 'Trim & Doors' },
  { id: 'closets',    label: 'Closets & Built-ins' },
  { id: 'drywall',    label: 'Drywall & Painting' },
  { id: 'outdoor',    label: 'Outdoor Living' },
  { id: 'fireplaces', label: 'Fireplaces' },
];
