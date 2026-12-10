export type Product = {
  slug: string;
  name: string;
  collection: string;
  botanical: string;
  volume: string;
  image: string;
  accent: string;
  surface: string;
  shortDescription: string;
  description: string;
  ingredients: string[];
  use: string;
  teamTip: string;
  benefits: string[];
  related: string;
};

export const products: Product[] = [
  {
    slug: 'sleep-essential-oil', name: 'Sleep Essential Oil', collection: 'sleep', botanical: 'Lavender', volume: '30 ml', image: '/bottle-sleep.svg', accent: '#df6d9e', surface: '#ffe8e9',
    shortDescription: 'A lavender-forward botanical blend for an unhurried evening ritual.',
    description: 'A considered blend built around the familiar, softly floral character of lavender. Keep it close for the quiet end of the day, or make it part of a ritual that is entirely your own.',
    ingredients: ['Lavandula angustifolia (lavender) oil', 'Jojoba seed oil', 'Botanical carrier blend'],
    use: 'Follow the directions printed on the final product label. Patch test first and keep away from eyes and children.',
    teamTip: 'Pair the scent with a few quiet minutes and a favourite book. The ritual can be as simple as you like.',
    benefits: ['Lavender-led aroma', 'Three considered ingredients', 'Amber glass dropper bottle'], related: 'calm-essential-oil',
  },
  {
    slug: 'passion-essential-oil', name: 'Passion Essential Oil', collection: 'passion', botanical: 'Rose', volume: '30 ml', image: '/bottle-passion.svg', accent: '#eb0312', surface: '#ffc8cd',
    shortDescription: 'A floral rose blend with a bright, gently layered scent.',
    description: 'Rose brings a familiar floral note to this small-batch blend. Thoughtful, uncomplicated, and easy to make your own, it is designed for moments when you want to pause and reset your attention.',
    ingredients: ['Rosa damascena (rose) extract', 'Jojoba seed oil', 'Botanical carrier blend'],
    use: 'Follow the directions printed on the final product label. Patch test first and keep away from eyes and children.',
    teamTip: 'A single drop on a scent strip lets the rose notes open slowly before you decide where the blend belongs in your routine.',
    benefits: ['Rose-led aroma', 'Three considered ingredients', 'Amber glass dropper bottle'], related: 'energy-essential-oil',
  },
  {
    slug: 'calm-essential-oil', name: 'Calm Essential Oil', collection: 'calm', botanical: 'Cedar', volume: '30 ml', image: '/bottle-calm.svg', accent: '#aa8a14', surface: '#d9d9a2',
    shortDescription: 'A warm cedarwood blend with a dry, grounding character.',
    description: 'Cedarwood gives this botanical blend its warm, wood-toned character. We kept the formula simple and the scent close to the ingredient, leaving space for the ritual you choose to build around it.',
    ingredients: ['Cedrus atlantica (cedarwood) oil', 'Jojoba seed oil', 'Botanical carrier blend'],
    use: 'Follow the directions printed on the final product label. Patch test first and keep away from eyes and children.',
    teamTip: 'The warm cedar note pairs naturally with a slower routine: open a window, make a cup of tea, and take your time.',
    benefits: ['Cedarwood-led aroma', 'Three considered ingredients', 'Amber glass dropper bottle'], related: 'sleep-essential-oil',
  },
  {
    slug: 'energy-essential-oil', name: 'Energy Essential Oil', collection: 'energy', botanical: 'Citrus', volume: '30 ml', image: '/bottle-energy.svg', accent: '#28cde3', surface: '#e0fbff',
    shortDescription: 'A lively citrus blend with a clean, zesty opening.',
    description: 'Bright citrus oils give this blend a fresh, expressive opening. A simple botanical composition for a change of scene, a morning ritual, or any moment that calls for a lighter atmosphere.',
    ingredients: ['Citrus limon (lemon) peel oil', 'Jojoba seed oil', 'Botanical carrier blend'],
    use: 'Follow the directions printed on the final product label. Patch test first and keep away from eyes and children.',
    teamTip: 'Citrus oils can be light sensitive. Follow the label directions and store your bottle away from direct sun.',
    benefits: ['Citrus-led aroma', 'Three considered ingredients', 'Amber glass dropper bottle'], related: 'passion-essential-oil',
  },
  {
    slug: 'cbd-body-oil', name: 'High CBD Hemp Oil', collection: 'cbd', botanical: 'Hemp', volume: '30 ml', image: '/bottle-cbd.svg', accent: '#413dd5', surface: '#dafce0',
    shortDescription: 'A hemp-derived botanical oil, presented in a glass dropper bottle.',
    description: 'A plant-led hemp oil with a clean, simple presentation. The concept pairs a compact amber bottle with a tall paper carton; final composition, strength, sourcing, and directions must be confirmed from approved product information.',
    ingredients: ['Hemp-derived oil', 'Carrier oil'],
    use: 'This prototype contains no verified cannabinoid concentration or use directions. Use only after the final product label and applicable requirements are approved.',
    teamTip: 'Keep product language factual and use the final approved label for ingredients, strength, and directions.',
    benefits: ['Hemp-derived oil', 'Dropper bottle and carton concept', 'Label details pending approval'], related: 'sleep-essential-oil',
  },
  {
    slug: 'botanical-reed-diffuser', name: 'Botanical Reed Diffuser', collection: 'diffusers', botanical: 'Citrus & Cedar', volume: '100 ml', image: '/product-diffuser.svg', accent: '#aa8a14', surface: '#e7e5c4',
    shortDescription: 'A room fragrance concept with citrus, cedar, and a quiet botanical finish.',
    description: 'An ambient fragrance concept designed for a slow, even release. The pale glass vessel and natural reeds keep the presentation simple; fragrance composition and safety details are placeholders pending product approval.',
    ingredients: ['Fragrance blend — to be confirmed', 'Diffuser base — to be confirmed'],
    use: 'The final diffuser instructions, safety information, and room-size guidance must be supplied with the approved product.',
    teamTip: 'Turn the reeds only as directed on the finished label and place the diffuser on a stable, protected surface.',
    benefits: ['Reed diffuser format', 'Citrus and cedar concept', 'Formula details pending approval'], related: 'evening-ritual-kit',
  },
  {
    slug: 'jojoba-carrier-oil', name: 'Jojoba Carrier Oil', collection: 'carrier-oils', botanical: 'Jojoba', volume: '100 ml', image: '/product-carrier.svg', accent: '#aa8a14', surface: '#e7e5c4',
    shortDescription: 'A single-ingredient carrier oil concept for blending and everyday care.',
    description: 'A straightforward carrier oil concept with one featured botanical ingredient. Product sourcing, grade, and skin-use directions are intentionally left for final supplier and compliance review.',
    ingredients: ['Simmondsia chinensis (jojoba) seed oil — supplier details pending'],
    use: 'Confirm the final product label and patch test before use. This concept page does not replace approved directions.',
    teamTip: 'Keep ingredient lists clear and traceable. Add supplier and batch information when the final product is selected.',
    benefits: ['Single botanical ingredient concept', 'Carrier-oil format', 'Sourcing details pending approval'], related: 'calm-essential-oil',
  },
  {
    slug: 'evening-ritual-kit', name: 'Evening Ritual Kit', collection: 'special-kits', botanical: 'Lavender & Cedar', volume: '2 piece set', image: '/product-kit.svg', accent: '#df6d9e', surface: '#ffe8e9',
    shortDescription: 'A considered two-piece gift set concept for an evening routine.',
    description: 'A simple set concept brings together two complementary botanical blends in one gift-ready package. Exact contents, sizes, and packaging remain placeholders until the assortment is approved.',
    ingredients: ['Sleep Essential Oil concept', 'Calm Essential Oil concept'],
    use: 'Review the individual product labels for directions and ingredient information before using any item in the final set.',
    teamTip: 'A good set is easy to understand at a glance. Keep the final contents, sizes, and product notes visible on the package.',
    benefits: ['Two-piece set concept', 'Gift-ready packaging direction', 'Contents pending approval'], related: 'sleep-essential-oil',
  },
];

export type Collection = { slug: string; title: string; shortDescription: string; description: string; productSlug: string; accent: string; surface: string; };

export const collections: Collection[] = [
  { slug: 'sleep', title: 'Sleep', shortDescription: 'Soft lavender notes for an unhurried evening.', description: 'An evening collection centred on lavender and a slower, more considered ritual.', productSlug: 'sleep-essential-oil', accent: '#df6d9e', surface: '#ffe8e9' },
  { slug: 'passion', title: 'Passion', shortDescription: 'Rose-led botanicals with a layered floral character.', description: 'A floral direction built around rose, with a bright and gently layered scent.', productSlug: 'passion-essential-oil', accent: '#eb0312', surface: '#ffc8cd' },
  { slug: 'calm', title: 'Calm', shortDescription: 'Warm cedarwood with a grounded, wood-toned character.', description: 'A warm, cedarwood-led collection for simple, familiar botanical rituals.', productSlug: 'calm-essential-oil', accent: '#aa8a14', surface: '#d9d9a2' },
  { slug: 'energy', title: 'Energy', shortDescription: 'Bright citrus notes for a fresh change of scene.', description: 'A fresh citrus direction with a clean, expressive opening.', productSlug: 'energy-essential-oil', accent: '#28cde3', surface: '#e0fbff' },
  { slug: 'cbd', title: 'CBD', shortDescription: 'A hemp-derived oil concept with details pending approval.', description: 'A hemp-derived botanical oil concept. Strength, sourcing, directions, and approved product details are pending.', productSlug: 'cbd-body-oil', accent: '#413dd5', surface: '#dafce0' },
  { slug: 'diffusers', title: 'Diffusers', shortDescription: 'Ambient botanical fragrance for considered spaces.', description: 'A room-fragrance direction with a quiet botanical character. Formula and safety details are pending final product selection.', productSlug: 'botanical-reed-diffuser', accent: '#aa8a14', surface: '#e7e5c4' },
  { slug: 'carrier-oils', title: 'Carrier Oils', shortDescription: 'Straightforward single-ingredient botanical oils.', description: 'A small collection of carrier oils with clear ingredient information and sourcing details to be confirmed.', productSlug: 'jojoba-carrier-oil', accent: '#aa8a14', surface: '#e7e5c4' },
  { slug: 'special-kits', title: 'Special Kits', shortDescription: 'A considered set of botanical essentials.', description: 'Gift-ready sets that bring complementary botanical products together. Contents and sizes are pending approval.', productSlug: 'evening-ritual-kit', accent: '#df6d9e', surface: '#ffe8e9' },
];

export const findProduct = (slug: string) => products.find((product) => product.slug === slug);
export const findCollection = (slug: string) => collections.find((collection) => collection.slug === slug);

