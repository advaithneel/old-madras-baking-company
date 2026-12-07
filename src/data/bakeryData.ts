export type MenuCategory = 'Breads' | 'Pastries' | 'Cakes' | 'Coffee';

export interface SignatureBake {
  id: string;
  name: string;
  category: string;
  price: string;
  description: string;
  image?: string;
  imageAlt?: string;
  placeholderNote?: string;
  bakeNote: string;
}

export interface MenuItem {
  id: string;
  name: string;
  category: MenuCategory;
  price: string;
  priceVerified?: boolean;
  description: string;
  highlight?: string;
}

export interface Outlet {
  id: string;
  neighbourhood: string;
  address: string;
  landmark: string;
  hours: string;
  phone?: string;
  priceForTwo: string;
  mapsUrl: string;
  swiggyUrl: string;
  zomatoUrl: string;
  isFlagship?: boolean;
}

export interface StoryChapter {
  roman: string;
  era: string;
  title: string;
  summary: string;
  detail: string;
}

export interface GalleryPost {
  id: string;
  image?: string;
  alt: string;
  caption: string;
  location: string;
  aspect: 'square' | 'tall';
  placeholderLabel?: string;
}

export interface HeroStory {
  index: string;
  label: string;
  headlinePrefix: string;
  headlineItalic: string;
  headlineSuffix: string;
  subline: string;
  ctaLabel: string;
  targetId: string;
  image: string;
  imageAlt: string;
  caption: string;
}

export interface BakingCycleStage {
  id: string;
  step: string;
  title: string;
  subtitle: string;
  description: string;
  metricLabel: string;
  metricValue: string;
  secondMetricLabel: string;
  secondMetricValue: string;
  image: string;
  imageAlt: string;
}

export interface PairingRecommendation {
  key: string;
  title: string;
  bakeName: string;
  bakeCategory: MenuCategory;
  bakePrice: string;
  drinkName: string;
  drinkPrice: string;
  totalPrice: string;
  rationale: string;
  image?: string;
  imageAlt?: string;
}

export const BAKERY_PHOTOS = {
  exteriorTrees: './assets/aistudio/image_07301103.png',
  exteriorTamilSign: './assets/aistudio/image_fc7cd32b.png',
  pastryFlatlay: './assets/aistudio/image_360649ef.png',
  pastryCounter: './assets/aistudio/image_92e4ca6d.png',
  interiorTable: './assets/aistudio/image_da2d6394.png',
  interiorBakers: './assets/aistudio/image_902b64ec.png',
  interiorShelves: './assets/aistudio/image_069c22ff.png',
};

export const HERO_STORIES: HeroStory[] = [
  {
    index: '01',
    label: 'Old Madras Heritage',
    headlinePrefix: 'Baked fresh, the ',
    headlineItalic: 'old Madras',
    headlineSuffix: ' way.',
    subline:
      'Reviving the European street bakeries of old Madras—slatted dark timber, warm Edison glow, and zero-preservative loaves baked from dawn across four Chennai neighbourhoods.',
    ctaLabel: 'Explore Signature Bakes',
    targetId: 'culture',
    image: BAKERY_PHOTOS.pastryFlatlay,
    imageAlt:
      'Old Madras Baking Company morning pastries, cinnamon swirls, custard tart, brownies, and espresso on a timber board',
    caption: 'Morning Pass · Laminated Danishes, Swirls & House Roast',
  },
  {
    index: '02',
    label: 'Zero Preservatives',
    headlinePrefix: 'Bread ',
    headlineItalic: 'that',
    headlineSuffix: ' remembers real flour.',
    subline:
      'Slow-fermented country sourdough, blistered French baguettes, and cultured-butter pastries—hand-shaped without softeners or artificial shelf-life improvers.',
    ctaLabel: 'See the Bake Cycle',
    targetId: 'cycle',
    image: BAKERY_PHOTOS.interiorBakers,
    imageAlt:
      'Bakers arranging fresh sourdough loaves and baguettes on wooden racks behind the OMBC counter',
    caption: '36-Hour Ferment · Slatted Timber Bread Racks',
  },
  {
    index: '03',
    label: 'Four Chennai Doors',
    headlinePrefix: 'Warm lights & ',
    headlineItalic: 'Madras',
    headlineSuffix: ' mornings.',
    subline:
      'Step under our English and Tamil wooden fascia boards from 8:00 AM to 9:00 PM in Alwarpet, Adyar, Chetpet, and Nungambakkam—or order via Swiggy & Zomato.',
    ctaLabel: 'Find Your Bakehouse',
    targetId: 'outlets',
    image: BAKERY_PHOTOS.exteriorTrees,
    imageAlt:
      'The Old Madras Baking Company storefront framed by green Chennai trees with warm interior lights',
    caption: 'Alwarpet Flagship · 279 TTK Road · Open 8 AM – 9 PM',
  },
];

export const MARQUEE_ITEMS: string[] = [
  'Butter & Almond Croissants',
  'Country Sourdough',
  'French Baguette',
  'Rosemary Focaccia',
  'Coconut Bun',
  'Custard Danish',
  'Portuguese Custard Pie',
  'Old Fashion Chocolate Cake',
  'Victoria Cake',
  'Carrot Cake',
  'Christmas Plum Cake',
  'Banoffee Tart',
  'Japanese Rusk',
  'Madras Filter Coffee',
];

export const STORY_CHAPTERS: StoryChapter[] = [
  {
    roman: 'I',
    era: 'The Old Madras Era',
    title: 'European Ovens Along Madras Streets',
    summary:
      'Long before express supermarkets, corner bakeries across Georgetown, Mount Road, and Mylapore woke before dawn to bake crisp loaves, teatime Victoria sponges, and spiced plum cakes in brick ovens.',
    detail:
      'Old Madras Baking Company revives that unhurried neighbourhood ritual—where bread is shaped by hand and cooled on slatted timber racks.',
  },
  {
    roman: 'II',
    era: 'Honest Ingredients',
    title: 'Zero Preservatives, All Natural Dough',
    summary:
      'Every loaf and pastry begins with unbleached flour, cultured butter, slow-fermented starters, and real vanilla custard—never artificial softeners or shelf-life improvers.',
    detail:
      'Our counter chalkboards still carry the same promise: store your loaf properly, slice what you need, and toast straight to revive the crust.',
  },
  {
    roman: 'III',
    era: 'Warm Wood & Amber Light',
    title: 'Victorian Warmth in Modern Chennai',
    summary:
      'Vertical timber slats, hand-lettered blackboards, brass accents, and warm yellow Edison bulbs welcome morning coffee regulars and afternoon cake hunters alike.',
    detail:
      'Tamil and English wooden fascia boards stand side by side at our doors, rooted firmly in Chennai’s culinary heritage.',
  },
  {
    roman: 'IV',
    era: 'Daily Batch Rhythm',
    title: 'Four Neighbourhoods, Open 8 AM – 9 PM',
    summary:
      'From morning filter coffee and warm croissants at eight to evening sourdough runs before nine, ovens turn continuously across Alwarpet, Adyar, Chetpet, and Nungambakkam.',
    detail: 'Walk in for the aroma, or order fresh to your doorstep via Swiggy and Zomato.',
  },
];

export const BAKING_CYCLE_STAGES: BakingCycleStage[] = [
  {
    id: 'ferment',
    step: '01',
    title: 'Ferment',
    subtitle: 'Wild starter, unbleached grain & time',
    description:
      'Our Country Sourdough and French Baguettes begin 36 hours ahead of the counter. Slow cold fermentation develops natural acidity, blistered crusts, and deep keeping quality with zero chemical improvers.',
    metricLabel: 'Cold Proofing',
    metricValue: '36 Hours',
    secondMetricLabel: 'Preservatives',
    secondMetricValue: '0.0%',
    image: BAKERY_PHOTOS.interiorBakers,
    imageAlt: 'OMBC bakers managing fresh fermented loaves on wooden racks',
  },
  {
    id: 'laminate',
    step: '02',
    title: 'Laminate',
    subtitle: 'Twenty-seven layers of cultured butter',
    description:
      'In cool morning prep rooms, dough and chilled butter are folded into twenty-seven crisp sheets for Butter Croissants, Custard Danishes, and flaky Madras Paneer and 3-Cheese Puffs.',
    metricLabel: 'Pastry Folds',
    metricValue: '27 Layers',
    secondMetricLabel: 'Counter Pastry Rate',
    secondMetricValue: '₹50 – ₹80',
    image: BAKERY_PHOTOS.pastryCounter,
    imageAlt: 'Glass bakery display with Custard Danish, Custard Bun, Apple Crumble, and flaky puffs',
  },
  {
    id: 'bake',
    step: '03',
    title: 'Bake',
    subtitle: 'Caramelised crusts & house vanilla custard',
    description:
      'Deck ovens turn steadily from dawn—blistering Portuguese Custard Pies at high heat, baking spiced Christmas Plum Cakes, and glazing golden Cinnamon Swirls to cool on dark wood tables.',
    metricLabel: 'Daily Window',
    metricValue: '8 AM – 9 PM',
    secondMetricLabel: 'Average Spend',
    secondMetricValue: '~₹300 / two',
    image: BAKERY_PHOTOS.pastryFlatlay,
    imageAlt: 'Freshly baked danishes, swirls, brownies, and tart on wooden table',
  },
  {
    id: 'brew',
    step: '04',
    title: 'Brew',
    subtitle: 'Brass-filter decoction & whole milk froth',
    description:
      'Before the first loaves leave the rack, South Indian peaberry and chicory coffee drips through traditional brass filters—pulled high into a brass davara-tumbler or chilled over ice.',
    metricLabel: 'Filter Coffee',
    metricValue: '₹75 Cup',
    secondMetricLabel: 'Vessel',
    secondMetricValue: 'Brass Davara',
    image: BAKERY_PHOTOS.interiorTable,
    imageAlt: 'Warm Edison lighting over communal wooden table at Old Madras Baking Company',
  },
];

export const SIGNATURE_BAKES: SignatureBake[] = [
  {
    id: 'custard-danish',
    name: 'Custard Danish & Swirls',
    category: 'Laminated Pastry',
    price: '₹80',
    description:
      'Flaky, golden twenty-seven-layer pastry baked with silky house-made vanilla custard and berry compote.',
    image: BAKERY_PHOTOS.pastryFlatlay,
    imageAlt: 'Old Madras Baking Company laminated danishes, cinnamon swirls, brownies, and tart on wooden board',
    bakeNote: 'Counter favourite · Baked 8:00 AM',
  },
  {
    id: 'counter-puffs',
    name: 'Custard Bun & Heritage Puffs',
    category: 'Savory & Sweet Counter',
    price: '₹50 – ₹80',
    description:
      'Sweet Custard Bun (₹50), Apple Crumble (₹75), and crisp flaky 3-Cheese, Paneer, and Egg Puffs (₹80) straight from the glass display.',
    image: BAKERY_PHOTOS.pastryCounter,
    imageAlt: 'Old Madras Baking Company glass pastry counter showing Custard Danish, Custard Bun, Apple Crumble, and flaky puffs',
    bakeNote: 'Exact counter pricing · Fresh batch',
  },
  {
    id: 'artisan-loaves',
    name: 'Country Sourdough & French Baguette',
    category: 'Hearth Breads',
    price: '₹140 – ₹220',
    description:
      'Slow-fermented crusty sourdough boules, blistered French baguettes, and olive-oil rosemary focaccia—zero preservatives.',
    image: BAKERY_PHOTOS.interiorBakers,
    imageAlt: 'Bakers arranging fresh sourdough loaves and baguettes on wooden racks behind the OMBC counter',
    bakeNote: '36-hour cold fermentation',
  },
  {
    id: 'butter-almond-croissant',
    name: 'Butter & Almond Croissants',
    category: 'Morning Viennoiserie',
    price: '₹110 – ₹145',
    description:
      'Honeycombed crumb laminated with pure dairy butter, or twice-baked with toasted almond frangipane and flaked almonds.',
    placeholderNote: 'Archival Photo Pending · Photographed Fresh Next Bake',
    bakeNote: 'Best paired with Filter Coffee',
  },
  {
    id: 'portuguese-custard-pie',
    name: 'Portuguese Custard Pie',
    category: 'Old-World Tart',
    price: '₹95',
    description:
      'Caramelised blistered custard nestled inside shattering crisp puff pastry, dusted lightly with warm Ceylon cinnamon.',
    placeholderNote: 'Archival Photo Pending · Freshly Baked Daily',
    bakeNote: 'Caramelised at high heat',
  },
  {
    id: 'christmas-plum-cake',
    name: 'Heritage Christmas Plum Cake',
    category: 'Victorian Teatime Cake',
    price: '₹240',
    description:
      'Dark, aromatic fruit cake steeped with macerated raisins, candied citrus peel, nutmeg, and roasted cashews.',
    placeholderNote: 'Archival Photo Pending · House Heritage Recipe',
    bakeNote: 'Inspired by old Madras clubs',
  },
  {
    id: 'banoffee-tart',
    name: 'Banoffee Tart & Victoria Cake',
    category: 'Patisserie & Cakes',
    price: '₹140 – ₹180',
    description:
      'Rich biscuit crust layered with slow-simmered toffee, ripe bananas, and whipped cream—alongside classic berry-jam Victoria sponge.',
    placeholderNote: 'Archival Photo Pending · Chilled Glass Counter',
    bakeNote: 'Around ₹300 for two',
  },
  {
    id: 'japanese-rusk',
    name: 'Japanese Rusk & Coconut Bun',
    category: 'Tea-Time Classics',
    price: '₹65 – ₹110',
    description:
      'Crisp, twice-baked buttered bread rusks for dipping into filter coffee, and pillowy Madras-style sweetened coconut buns.',
    placeholderNote: 'Archival Photo Pending · Packed Fresh Daily',
    bakeNote: 'Zero artificial improvers',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Breads
  {
    id: 'm-sourdough',
    name: 'Country Sourdough',
    category: 'Breads',
    price: '₹220',
    description: 'Naturally leavened wild-yeast boule with a crackly caramelised crust and open, tangy crumb.',
    highlight: '36-hr ferment',
  },
  {
    id: 'm-baguette',
    name: 'French Baguette',
    category: 'Breads',
    price: '₹140',
    description: 'Traditional crusty French loaf scored by hand for crisp edges and tender interior.',
  },
  {
    id: 'm-focaccia',
    name: 'Rosemary & Sea Salt Focaccia',
    category: 'Breads',
    price: '₹175',
    description: 'Dimpled extra-virgin olive oil slab topped with fresh rosemary sprigs and flaky sea salt.',
  },
  {
    id: 'm-coconut-bun',
    name: 'Coconut Bun',
    category: 'Breads',
    price: '₹65',
    description: 'Soft milk-bread roll swirled with fragrant toasted coconut and jaggery-kissed filling.',
    highlight: 'Madras classic',
  },
  {
    id: 'm-japanese-rusk',
    name: 'Japanese Rusk',
    category: 'Breads',
    price: '₹110',
    description: 'Delicately crisp, twice-baked golden bread slices glazed lightly with cultured butter and sugar.',
  },

  // Pastries
  {
    id: 'm-butter-croissant',
    name: 'Butter Croissant',
    category: 'Pastries',
    price: '₹110',
    description: 'Feather-light laminated crescent with shatteringly crisp layers and rich cultured butter aroma.',
    highlight: 'Morning batch',
  },
  {
    id: 'm-almond-croissant',
    name: 'Almond Croissant',
    category: 'Pastries',
    price: '₹145',
    description: 'Filled with toasted almond frangipane, twice-baked and crowned with crisp almond flakes.',
  },
  {
    id: 'm-custard-danish',
    name: 'Custard Danish',
    category: 'Pastries',
    price: '₹80',
    priceVerified: true,
    description: 'Sweet flaky laminated pastry swirled with velvety house-made vanilla custard.',
    highlight: 'Counter favourite',
  },
  {
    id: 'm-custard-bun',
    name: 'Custard Bun',
    category: 'Pastries',
    price: '₹50',
    priceVerified: true,
    description: 'Pillow-soft sweet bun crowned and filled with silky homemade custard.',
  },
  {
    id: 'm-portuguese-pie',
    name: 'Portuguese Custard Pie',
    category: 'Pastries',
    price: '₹95',
    description: 'Blistered egg-custard tart baked at high heat in crisp spiral pastry.',
  },
  {
    id: 'm-apple-crumble',
    name: 'Apple Crumble',
    category: 'Pastries',
    price: '₹75',
    priceVerified: true,
    description: 'Spiced baked apples beneath a golden, buttery oat-streusel topping.',
  },
  {
    id: 'm-cheese-puff',
    name: '3 Cheese Puffs',
    category: 'Pastries',
    price: '₹80',
    priceVerified: true,
    description: 'Flaky puff pastry filled with melted mozzarella, cheddar, parmesan, and green chillies.',
  },
  {
    id: 'm-paneer-puff',
    name: 'Paneer Puff / Egg Puff',
    category: 'Pastries',
    price: '₹80',
    priceVerified: true,
    description: 'Golden bakery puffs folded around spiced paneer makhani or classic Madras masala egg.',
  },

  // Cakes
  {
    id: 'm-chocolate-cake',
    name: 'Old Fashion Chocolate Cake',
    category: 'Cakes',
    price: '₹180',
    description: 'Deep cocoa sponge layered with glossy dark-chocolate fudge ganache, just like Sunday tea.',
    highlight: 'House icon',
  },
  {
    id: 'm-victoria-cake',
    name: 'Victoria Cake',
    category: 'Cakes',
    price: '₹160',
    description: 'Tender butter sponge sandwiched with tart berry preserve and light vanilla cream.',
  },
  {
    id: 'm-carrot-cake',
    name: 'Spiced Carrot Cake',
    category: 'Cakes',
    price: '₹165',
    description: 'Moist cinnamon-spiced carrot and walnut crumb finished with tangy cream-cheese frosting.',
  },
  {
    id: 'm-plum-cake',
    name: 'Christmas Plum Cake',
    category: 'Cakes',
    price: '₹240',
    description: 'Aged dark fruit loaf packed with soaked currants, raisins, citrus peel, and warm spices.',
    highlight: 'Heritage recipe',
  },
  {
    id: 'm-banoffee-tart',
    name: 'Banoffee Tart',
    category: 'Cakes',
    price: '₹155',
    description: 'Crisp biscuit shell brimming with caramelised dulce de leche, sliced banana, and cream.',
  },

  // Coffee
  {
    id: 'm-madras-filter',
    name: 'Madras Filter Coffee',
    category: 'Coffee',
    price: '₹75',
    description: 'Traditional South Indian brass-filter decoction frothed high with farm-fresh whole milk.',
    highlight: 'Served in brass davara',
  },
  {
    id: 'm-iced-madras',
    name: 'Iced Madras Coffee',
    category: 'Coffee',
    price: '₹115',
    description: 'Bold slow-dripped chicory coffee decoction chilled over ice with creamy sweetened milk.',
  },
  {
    id: 'm-hot-chocolate',
    name: 'Hot Chocolate',
    category: 'Coffee',
    price: '₹145',
    description: 'Rich melted dark chocolate whisked into steamed milk—thick, comforting, and zero cocoa powder shortcuts.',
  },
  {
    id: 'm-hazelnut-cappuccino',
    name: 'Hazelnut Cappuccino',
    category: 'Coffee',
    price: '₹150',
    description: 'Freshly pulled espresso folded with roasted hazelnut notes and velvety textured milk.',
  },
];

export const PAIRING_RECOMMENDATIONS: PairingRecommendation[] = [
  {
    key: 'morning-sweet',
    title: 'The Eight O’Clock Madras Ritual',
    bakeName: 'Custard Danish',
    bakeCategory: 'Pastries',
    bakePrice: '₹80',
    drinkName: 'Madras Filter Coffee',
    drinkPrice: '₹75',
    totalPrice: '₹155',
    rationale:
      'Flaky twenty-seven-layer vanilla custard pastry balanced by hot, frothy chicory-peaberry decoction poured in a brass davara.',
    image: BAKERY_PHOTOS.pastryFlatlay,
    imageAlt: 'Custard Danish and morning pastry board with coffee',
  },
  {
    key: 'morning-savory',
    title: 'Crisp Breakfast Counter Pass',
    bakeName: '3 Cheese Puffs',
    bakeCategory: 'Pastries',
    bakePrice: '₹80',
    drinkName: 'Hazelnut Cappuccino',
    drinkPrice: '₹150',
    totalPrice: '₹230',
    rationale:
      'Shatteringly crisp puff pastry filled with three melted cheeses and green chillies, alongside roasted hazelnut espresso.',
    image: BAKERY_PHOTOS.pastryCounter,
    imageAlt: 'OMBC glass counter showing flaky savoury puffs and pastries',
  },
  {
    key: 'afternoon-sweet',
    title: 'Victorian Teatime Table',
    bakeName: 'Old Fashion Chocolate Cake',
    bakeCategory: 'Cakes',
    bakePrice: '₹180',
    drinkName: 'Iced Madras Coffee',
    drinkPrice: '₹115',
    totalPrice: '₹295',
    rationale:
      'Deep cocoa sponge layered with dark fudge ganache, cooled down with slow-dripped iced Madras coffee for humid Chennai afternoons.',
    image: BAKERY_PHOTOS.interiorShelves,
    imageAlt: 'Afternoon interior seating and cake counter at Old Madras Baking Company',
  },
  {
    key: 'afternoon-savory',
    title: 'Midday Hearth & Loaf Table',
    bakeName: 'Rosemary & Sea Salt Focaccia',
    bakeCategory: 'Breads',
    bakePrice: '₹175',
    drinkName: 'Iced Madras Coffee',
    drinkPrice: '₹115',
    totalPrice: '₹290',
    rationale:
      'Olive-oil dimpled slab fragrant with fresh rosemary and sea salt, paired with chilled filter decoction.',
    image: BAKERY_PHOTOS.interiorBakers,
    imageAlt: 'Fresh loaves and hearth breads behind the OMBC wooden counter',
  },
  {
    key: 'evening-sweet',
    title: 'Twilight Nostalgia Pour',
    bakeName: 'Apple Crumble & Custard Bun',
    bakeCategory: 'Pastries',
    bakePrice: '₹125',
    drinkName: 'Hot Chocolate',
    drinkPrice: '₹145',
    totalPrice: '₹270',
    rationale:
      'Spiced baked apples and a pillowy ₹50 Custard Bun paired with rich melted dark-chocolate steamed milk.',
    image: BAKERY_PHOTOS.interiorTable,
    imageAlt: 'Warm Edison bulbs glowing over the communal wooden table in the evening',
  },
  {
    key: 'evening-savory',
    title: 'The Evening Loaf Run',
    bakeName: 'Country Sourdough',
    bakeCategory: 'Breads',
    bakePrice: '₹220',
    drinkName: 'Madras Filter Coffee',
    drinkPrice: '₹75',
    totalPrice: '₹295',
    rationale:
      'Take home a 36-hour naturally leavened sourdough boule for tomorrow’s toast, while sipping a hot ₹75 filter coffee at the counter.',
    image: BAKERY_PHOTOS.interiorBakers,
    imageAlt: 'Bakers packing fresh sourdough boules on wooden bread racks',
  },
];

export const OUTLETS: Outlet[] = [
  {
    id: 'alwarpet',
    neighbourhood: 'Alwarpet',
    address: '279, TTK Road, Sri Ram Nagar, Alwarpet, Chennai 600018',
    landmark: 'Near TTK Road Junction · Flagship Bakehouse',
    hours: '8:00 AM – 9:00 PM daily',
    phone: '+91 44 4208 4422',
    priceForTwo: 'Approx. ₹300 for two',
    mapsUrl: 'https://share.google/YqkfCix3Eqn3mD3lI',
    swiggyUrl: 'https://www.swiggy.com/search?query=Old%20Madras%20Baking%20Company%20Alwarpet',
    zomatoUrl: 'https://www.zomato.com/chennai/restaurants?q=Old%20Madras%20Baking%20Company%20Alwarpet',
    isFlagship: true,
  },
  {
    id: 'adyar',
    neighbourhood: 'Adyar',
    address: '36 1st Cross St, Kasturibai Nagar, Adyar, Chennai 600020',
    landmark: 'Tree-lined 1st Cross Street · Morning Coffee Bar',
    hours: '8:00 AM – 9:00 PM daily',
    priceForTwo: 'Approx. ₹300 for two',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Old+Madras+Baking+Company+36+1st+Cross+St+Kasturibai+Nagar+Adyar+Chennai',
    swiggyUrl: 'https://www.swiggy.com/search?query=Old%20Madras%20Baking%20Company%20Adyar',
    zomatoUrl: 'https://www.zomato.com/chennai/restaurants?q=Old%20Madras%20Baking%20Company%20Adyar',
  },
  {
    id: 'chetpet',
    neighbourhood: 'Chetpet',
    address: '91/1 Harrington Road, Chetpet, Chennai 600031',
    landmark: 'Harrington Road Avenue · Full Loaf Counter',
    hours: '8:00 AM – 9:00 PM daily',
    priceForTwo: 'Approx. ₹300 for two',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Old+Madras+Baking+Company+91%2F1+Harrington+Road+Chetpet+Chennai',
    swiggyUrl: 'https://www.swiggy.com/search?query=Old%20Madras%20Baking%20Company%20Chetpet',
    zomatoUrl: 'https://www.zomato.com/chennai/restaurants?q=Old%20Madras%20Baking%20Company%20Chetpet',
  },
  {
    id: 'nungambakkam',
    neighbourhood: 'Nungambakkam',
    address: 'Khader Nawaz Khan Road, Nungambakkam, Chennai 600006',
    landmark: 'KNK Road · Pastry & Espresso Lounge',
    hours: '8:00 AM – 9:00 PM daily',
    priceForTwo: 'Approx. ₹300 for two',
    mapsUrl:
      'https://www.google.com/maps/search/?api=1&query=Old+Madras+Baking+Company+Khader+Nawaz+Khan+Road+Nungambakkam+Chennai',
    swiggyUrl:
      'https://www.swiggy.com/search?query=Old%20Madras%20Baking%20Company%20Nungambakkam',
    zomatoUrl:
      'https://www.zomato.com/chennai/restaurants?q=Old%20Madras%20Baking%20Company%20Nungambakkam',
  },
];

export const GALLERY_POSTS: GalleryPost[] = [
  {
    id: 'g-1',
    image: BAKERY_PHOTOS.exteriorTrees,
    alt: 'The Old Madras Baking Company storefront beneath green Chennai trees with glowing yellow windows',
    caption: 'Morning light through the avenue trees outside our storefront.',
    location: 'Chennai Storefront',
    aspect: 'tall',
  },
  {
    id: 'g-2',
    image: BAKERY_PHOTOS.pastryFlatlay,
    alt: 'Freshly baked danishes, swirls, brownies, and tart slice arranged on a wooden board with espresso',
    caption: 'From the morning pass: laminated swirls, berry danish, brownies, and fresh roast.',
    location: 'Daily Pastry Table',
    aspect: 'square',
  },
  {
    id: 'g-3',
    image: BAKERY_PHOTOS.exteriorTamilSign,
    alt: 'Old Madras Baking Company storefront featuring English and vertical Tamil wooden signboards',
    caption: 'தி ஓல்டு மெட்ராஸ் பேக்கிங் கம்பெனி — proud Chennai roots at the entrance.',
    location: 'Street Fascia',
    aspect: 'square',
  },
  {
    id: 'g-4',
    image: BAKERY_PHOTOS.interiorTable,
    alt: 'Warm Edison bulbs hanging over a long communal wooden table and chalkboards inside OMBC',
    caption: 'Baked fresh every day. All natural. Zero preservatives.',
    location: 'Communal Dining Hall',
    aspect: 'tall',
  },
  {
    id: 'g-5',
    image: BAKERY_PHOTOS.pastryCounter,
    alt: 'Glass bakery counter displaying Custard Danish, Custard Bun, Apple Crumble, and flaky puffs',
    caption: 'Handwritten counter cards: Custard Bun ₹50, Apple Crumble ₹75, Custard Danish ₹80.',
    location: 'Pastry Glass Case',
    aspect: 'square',
  },
  {
    id: 'g-6',
    image: BAKERY_PHOTOS.interiorBakers,
    alt: 'Bakers working behind the slatted wood counter beneath handwritten bread storage chalkboards',
    caption: 'Our bakers sorting morning loaves onto slatted timber racks.',
    location: 'Bread Rack & Counter',
    aspect: 'square',
  },
  {
    id: 'g-7',
    image: BAKERY_PHOTOS.interiorShelves,
    alt: 'Wide interior view of dark walls, timber shelves with packaged rusks and snacks, and communal seating',
    caption: 'Quiet afternoon tables, rusks on the wall, and freshly chilled tarts.',
    location: 'Inside the Bakehouse',
    aspect: 'square',
  },
  {
    id: 'g-8',
    alt: 'Placeholder plate for upcoming seasonal Christmas Plum Cake & Filter Coffee shoot',
    caption: 'Seasonal Plum Cake & Brass Davara Coffee — archival photograph scheduled next batch.',
    location: 'Archival Plate Placeholder',
    aspect: 'square',
    placeholderLabel: 'Archival Photo Pending · Seasonal Batch',
  },
];
