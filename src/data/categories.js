// ─────────────────────────────────────────────
//  Messiah Store · Product Categories
// ─────────────────────────────────────────────

export const CATEGORIES = [
  {
    id:      'dairy',
    name:    'Dairy',
    bg:      '#F1EBDD',
    accent:  '#D97706',
    desc:    'Fresh milk, paneer, butter & more from trusted farms.',
    image:  '/images/categories/dairy.jpg',
  },
  {
    id:      'meats',
    name:    'Meats',
    bg:      '#F1E7E4',
    accent:  '#BE123C',
    desc:    'Premium cuts of chicken, mutton, fish & seafood.',
    image:  '/images/categories/meats.jpg',
  },
  {
    id:      'rice',
    name:    'Rice',
    bg:      '#E8EEE7',
    accent:  '#15803D',
    desc:    'Hand-picked premium grains from across India.',
    image:  '/images/categories/rice.jpg',
  }, 
  {
    id:      'spices',
    name:    'Spices',
    bg:      '#EFE8DC',
    accent:  '#C2410C',
    desc:    'Authentic whole & ground spices for every cuisine.',
    image:  '/images/categories/spices.jpg',
  },
];

export const getCategoryById = (id) =>
  CATEGORIES.find((c) => c.id === id) || CATEGORIES[0];
