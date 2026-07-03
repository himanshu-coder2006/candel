export const restaurantImages = {
  hero: '',
  menu: '',
  contact: '',
}

export const fallbackRestaurant = {
  hero: {
    eyebrow: 'Smash burger kitchen',
    title: 'Burger House',
    description:
      'Juicy smash burgers, loaded fries, crisp sides, and cold shakes made for lunch breaks, late-night cravings, and weekend hangouts.',
  },
  categories: [
    {
      title: 'Signature Burgers',
      description: 'Double patties, melted cheese, toasted buns, and bold house sauces.',
    },
    {
      title: 'Loaded Fries',
      description: 'Crispy fries stacked with cheese, jalapenos, chicken, and smoky dips.',
    },
    {
      title: 'Shakes & Sides',
      description: 'Thick shakes, onion rings, nuggets, and crunchy sides for every combo.',
    },
  ],
  features: ['Fresh patties', 'Fast delivery', 'Online reservation', 'Custom combos'],
  menu: [
    { name: 'Classic Cheese Smash', price: '$12', tag: 'Popular' },
    { name: 'Spicy Chicken Burger', price: '$14', tag: 'Hot' },
    { name: 'BBQ Bacon Double', price: '$17', tag: 'Chef pick' },
    { name: 'Loaded House Fries', price: '$9', tag: 'Crispy' },
  ],
}

export const navItems = [
  { label: 'Home', route: 'home' },
  { label: 'Menu', route: 'menu' },
  { label: 'About', route: 'about' },
  { label: 'Service', route: 'service' },
  { label: 'Contact', route: 'contact' },
  { label: 'Order', route: 'order' },
]
