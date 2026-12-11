// ===== Braz Remodeling – Gallery data =====
// Add one line per photo. Categories: bathrooms, kitchens, flooring, backsplash,
// trim, drywall, outdoor, fireplaces
// Before/after: add  before: 'images/gallery/xxx-before.jpg'
// Wide merged image (before/during/after): add  wide: true
// Video: { video: 'videos/xxx.mp4', src: 'images/gallery/xxx-poster.jpg', cat: 'bathrooms', title: '...' }
// Example:
// { src: 'images/gallery/bath-01.jpg', cat: 'bathrooms', title: 'Walk-in shower – Sarasota' },
// { src: 'images/gallery/kit-01-after.jpg', before: 'images/gallery/kit-01-before.jpg', cat: 'kitchens', title: 'Kitchen remodel' },
window.GALLERY = [
  // ---- Job 1: Kitchen & flooring remodel ----
  { src: 'images/gallery/kitchen01-before-during-after.jpg', wide: true, cat: 'kitchens', title: 'Kitchen & flooring remodel – before, during & after' },
  { video: 'videos/kitchen01-after.mp4?v=2', src: 'images/gallery/kitchen01-video-poster.jpg', cat: 'kitchens', title: 'Kitchen & flooring remodel – video walkthrough' },
  { src: 'images/gallery/kitchen01-after.jpg', cat: 'kitchens', title: 'New white shaker cabinets, stainless appliances & tile backsplash' },
  { src: 'images/gallery/kitchen01-during.jpg', cat: 'flooring', title: 'Subfloor rebuilt with new pressure-treated joists' },
  { src: 'images/gallery/kitchen01-before.jpg', cat: 'kitchens', title: 'Before – original kitchen & living area' },

  // ---- Job 2: Interior painting ----
  { video: 'videos/painting01.mp4?v=2', src: 'images/gallery/painting01-poster.jpg', cat: 'drywall', title: 'Interior painting – floors, stairs & railings fully protected' },
];

window.GALLERY_CATEGORIES = [
  { id: 'all',        label: 'All' },
  { id: 'bathrooms',  label: 'Bathrooms' },
  { id: 'kitchens',   label: 'Kitchens' },
  { id: 'flooring',   label: 'Tile & Flooring' },
  { id: 'backsplash', label: 'Backsplash' },
  { id: 'trim',       label: 'Trim & Doors' },
  { id: 'drywall',    label: 'Drywall & Painting' },
  { id: 'outdoor',    label: 'Outdoor Living' },
  { id: 'fireplaces', label: 'Fireplaces' },
];
