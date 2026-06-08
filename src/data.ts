/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MenuItem, Review, GalleryItem, BuffetPackage } from './types.ts';

// Dynamic paths to our premium generated images
export const IMAGES = {
  heroBg: '/src/assets/images/hero_interior_bg_1780906300582.png',
  sigStarter: '/src/assets/images/sig_kabab_tikka_1780906335741.png',
  sigBiryani: '/src/assets/images/sig_biryani_handi_1780906352950.png',
};

export const MENU_CATEGORIES = [
  { id: 'starters', name: 'Starters', icon: 'Sparkles' },
  { id: 'soups', name: 'Soups', icon: 'Soup' },
  { id: 'veg_special', name: 'Veg Special', icon: 'Leaf' },
  { id: 'paneer_delights', name: 'Paneer Delights', icon: 'Feather' },
  { id: 'chinese', name: 'Chinese Cuisine', icon: 'Flame' },
  { id: 'biryani', name: 'Biryani Collection', icon: 'Layers' },
  { id: 'tandoori', name: 'Tandoori Specials', icon: 'Compass' },
  { id: 'main_course', name: 'Main Course', icon: 'Utensils' },
  { id: 'desserts', name: 'Desserts', icon: 'IceCream' },
  { id: 'beverages', name: 'Beverages', icon: 'Coffee' },
];

export const MENU_ITEMS: MenuItem[] = [
  // 1. STARTERS
  {
    id: 'st-01',
    name: 'Zafrani Paneer Malai Tikka',
    category: 'starters',
    price: 310,
    description: 'Fresh cottage cheese cubes marinated in rich saffron, cream, cardamom, and subtle spices, grilled to golden perfection in our deep charcoal clay oven.',
    image: IMAGES.sigStarter,
    isChefSpecial: true,
    isVegetarian: true,
    rating: 4.9
  },
  {
    id: 'st-02',
    name: 'Tandoori Chatpata Mushrooms',
    category: 'starters',
    price: 260,
    description: 'Plump white button mushrooms stuffed with spiced cheese, garlic, cilantro, and charred in our traditional clay oven.',
    image: 'https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.8
  },
  {
    id: 'st-03',
    name: 'Hara Bhara Kebab Imperial',
    category: 'starters',
    price: 240,
    description: 'Pan-seared patties crafted with hand-picked spinach, green peas, mashed potatoes, stuffed with luxury dried figs and roasted cashews.',
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.7
  },

  // 2. SOUPS
  {
    id: 'sp-01',
    name: 'Tamatar Dhania Shorba',
    category: 'soups',
    price: 155,
    description: 'A delicate roasted plum tomato broth infused with fresh cilantro roots, spiced black pepper, and finished with golden roasted cumin.',
    image: 'https://images.unsplash.com/photo-1547592165-e1d17fed6005?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.8
  },
  {
    id: 'sp-02',
    name: 'Royal Lemon Coriander Soup',
    category: 'soups',
    price: 165,
    description: 'A light yet revitalizing clear broth simmered with minced farm vegetables, zesty lemon lime juice, and generous amounts of fresh coriander leaves.',
    image: 'https://images.unsplash.com/photo-1607532941433-304659e8198a?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.6
  },
  {
    id: 'sp-03',
    name: 'Golden Sweet Corn Velvet soup',
    category: 'soups',
    price: 175,
    description: 'Creamy sweet corn soup crafted with organic fresh corn kernels, premium white pepper, and garnished with delicate spring onion curls.',
    image: 'https://images.unsplash.com/photo-1541832676-9b763b0239ab?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.7
  },

  // 3. VEG SPECIAL
  {
    id: 'vg-01',
    name: 'Begusari Shahi Dum Aloo',
    category: 'veg_special',
    price: 280,
    description: 'Deep-fried golden potato cases filled with crushed chenna, raisins, and mint, slow-simmered in a rich velvety tomato-cashew sauce.',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600',
    isChefSpecial: true,
    isVegetarian: true,
    rating: 4.9
  },
  {
    id: 'vg-02',
    name: 'Nawabi Subz Meloni',
    category: 'veg_special',
    price: 275,
    description: 'Fresh seasonal vegetables cooked in a luxurious spinach and cream curry, accented with cracked black pepper and green cardamom.',
    image: 'https://images.unsplash.com/photo-1623653387945-2fd25214f8fc?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.7
  },
  {
    id: 'vg-03',
    name: 'Laziz Kaju Curry Gold',
    category: 'veg_special',
    price: 340,
    description: 'Roasted premium whole cashews simmered in an indulgent luxury onion-tomato-cashew nut onion gravy topped with premium saffron strings.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.8
  },

  // 4. PANEER DELIGHTS
  {
    id: 'pn-01',
    name: 'Green Laziz Shahi Paneer',
    category: 'paneer_delights',
    price: 330,
    description: 'Slow-simmered artisanal cottage cheese cooked in an ethereal light gold tomato-onion butter sauce infused with dry fenugreek leaves (kasuri methi).',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?auto=format&fit=crop&q=80&w=600',
    isChefSpecial: true,
    isVegetarian: true,
    rating: 5.0
  },
  {
    id: 'pn-02',
    name: 'Paneer Lababdar Supreme',
    category: 'paneer_delights',
    price: 320,
    description: 'Velvety block cottage cheese thoroughly tossed with minced capsicum in onion salad relish, with aromatic cashew paste and grated paneer dressings.',
    image: 'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.8
  },
  {
    id: 'pn-03',
    name: 'Kadhai Paneer Angara',
    category: 'paneer_delights',
    price: 315,
    description: 'Spicy cottage cheese strips cooked in a cast iron wok with fresh bell peppers, tomato segments, and freshly ground whole spices (Kadhai Masala).',
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.7
  },

  // 5. CHINESE CUISINE
  {
    id: 'ch-01',
    name: 'Chilli Paneer Hakka Style',
    category: 'chinese',
    price: 270,
    description: 'Crispy batter-coated cottage cheese triangles, pan-tossed with dark soya premium glaze, spring onions, fresh green capsicum, and birds eye chilies.',
    image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.8
  },
  {
    id: 'ch-02',
    name: 'Wok-Tossed Sichuan Noodles',
    category: 'chinese',
    price: 240,
    description: 'Steaming wheat noodles fire-tossed in heavy wok with fresh garlic, scallions, dry red peppers, and authentic house Sichuan peppercorn sauce.',
    image: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.6
  },
  {
    id: 'ch-03',
    name: 'Veg Manchurian Gravy',
    category: 'chinese',
    price: 250,
    description: 'Crispy cabbage, carrot and scallion roundels, deep fried and simmered slowly in an extremely aromatic tangy garlic-soy coriander broth.',
    image: 'https://images.unsplash.com/photo-1525755662778-989d0524087e?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.7
  },

  // 6. BIRYANI COLLECTION
  {
    id: 'by-01',
    name: 'Laziz Shahi Dum Biryani',
    category: 'biryani',
    price: 360,
    description: 'The King of Biryanis. Long-grain basmati saffron rice slow layered over soft cottage cheese, farm fresh vegetables, cooked in deep heavy sealed copper pot.',
    image: IMAGES.sigBiryani,
    isChefSpecial: true,
    isVegetarian: true,
    rating: 5.0
  },
  {
    id: 'by-02',
    name: 'Fragrant Kacchi Subz Biryani',
    category: 'biryani',
    price: 320,
    description: 'Uncooked raw vegetables marinated in minty rich yogurt, then nested under heavy basmati rice, steamed together with rose and kewra extracts.',
    image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.8
  },

  // 7. TANDOORI SPECIALS
  {
    id: 'td-01',
    name: 'Gourmet Cheese Garlic Naan',
    category: 'tandoori',
    price: 110,
    description: 'Super soft flatbread filled with luxury cheddar and mozzarella, topped with crushed garlic cloves and freshly chopped parsley, charred to bubble.',
    image: 'https://images.unsplash.com/photo-1601050690597-df056fb4ce78?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.9
  },
  {
    id: 'td-02',
    name: 'Laccha Paratha Pudina',
    category: 'tandoori',
    price: 85,
    description: 'Multi-layered crispy whole wheat bread dusted heavily with dry spearmint leaves and brushed liberally with organic golden clarified ghee.',
    image: 'https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.8
  },
  {
    id: 'td-03',
    name: 'Kashmiri Sweet Stuffed Naan',
    category: 'tandoori',
    price: 130,
    description: 'Soft sweet yeast leavened flatbread stuffed with a premium paste of almonds, pistachios, candied cherries, raisins, and wild forest honey.',
    image: 'https://images.unsplash.com/photo-1508746829417-e6f548d8d6ed?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.7
  },

  // 8. MAIN COURSE
  {
    id: 'mc-01',
    name: 'Royal Dal Makhani Laziz',
    category: 'main_course',
    price: 290,
    description: 'Premium whole black lentils slow-simmered over tandoor charcoal embers for 36 solid hours, cooked with fresh hand-churned white butter and cream sauce.',
    image: 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?auto=format&fit=crop&q=80&w=600',
    isChefSpecial: true,
    isVegetarian: true,
    rating: 5.0
  },
  {
    id: 'mc-02',
    name: 'Malai Kofta Gold Leaf',
    category: 'main_course',
    price: 310,
    description: 'Creamy soft paneer balls infused with almonds and raisins, coated elegantly in a premium cashmere yellow gravy with crushed cardamoms.',
    image: 'https://images.unsplash.com/photo-1623653387945-2fd25214f8fc?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.8
  },
  {
    id: 'mc-03',
    name: 'Amritsari Chole Pindi',
    category: 'main_course',
    price: 250,
    description: 'Spiced chickpeas prepared dry using premium tea leaves for deep dark color, ginger matchsticks, wild amchoor, and hand-ground black salts.',
    image: 'https://images.unsplash.com/photo-1546833999-b9f581a1996d?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.7
  },

  // 9. DESSERTS
  {
    id: 'ds-01',
    name: 'Kesari Shahi Tukda Royal',
    category: 'desserts',
    price: 190,
    description: 'Crispy desi ghee fried bread squares soaked completely in sugar syrup, layered with thick cardamom rabdi, loaded with silver vark and almonds.',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=600',
    isChefSpecial: true,
    isVegetarian: true,
    rating: 4.9
  },
  {
    id: 'ds-02',
    name: 'Hot Gulab Jamun with Rabdi',
    category: 'desserts',
    price: 150,
    description: 'Soft reduction of evaporated milk dumplings, thoroughly fried and soaked in rose water syrup, served over a bed of chilled saffron rabdi.',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.9
  },
  {
    id: 'ds-03',
    name: 'Elegantly Chilled Rabdi Cup',
    category: 'desserts',
    price: 140,
    description: 'Slow vaporized organic sweet milk reduction loaded with strands of Iranian saffron, chopped green pistachios and green cardamom powder.',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.8
  },

  // 10. BEVERAGES
  {
    id: 'bv-01',
    name: 'Cardamom Saffron Lassi',
    category: 'beverages',
    price: 130,
    description: 'Rich home-churned fresh thick yoghurt sweet drink, scented with cardamom seeds, luxury saffron threads, and decorated with dry dry rose petals.',
    image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.9
  },
  {
    id: 'bv-02',
    name: 'Fresh Mint Mojito Breeze',
    category: 'beverages',
    price: 140,
    description: 'Extremely cooling summer beverage made with crushed fresh spearmint leaves, muddled lemon chunks, brown sugar beads, topped with sodas.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.8
  },
  {
    id: 'bv-03',
    name: 'Spiced Masala Lemon Shikanji',
    category: 'beverages',
    price: 95,
    description: 'Traditional Indian lemonade crushed of key limes, pink himalayan rock salt, fresh ginger juices, roasted cumin, and minty syrups.',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=600',
    isVegetarian: true,
    rating: 4.7
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gl-01',
    title: 'Emerald Dining Room',
    category: 'interior',
    image: IMAGES.heroBg,
    description: 'The main luxury lounge of Green Laziz, featuring emerald velvet seating, golden trim, and grand sparkling chandeliers.'
  },
  {
    id: 'gl-02',
    title: 'Nawabi Kebab Platter',
    category: 'dishes',
    image: IMAGES.sigStarter,
    description: 'Chef Ajay Jhas signature Paneer Tikka presented beautifully on a charcoal slate plate with microgreens.'
  },
  {
    id: 'gl-03',
    title: 'Royal Biryani Masterpiece',
    category: 'dishes',
    image: IMAGES.sigBiryani,
    description: 'Our award-winning Biryani slow-cooked in hand-crafted brass pots, infusing original Mughlai and Bihari aromatics.'
  },
  {
    id: 'gl-04',
    title: 'Elegant Family Gathering',
    category: 'dining',
    image: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800',
    description: 'Families share delightful memories under the warm luxury lighting of our spacious fine dining hall.'
  },
  {
    id: 'gl-05',
    title: 'Private Celebration Hall',
    category: 'events',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&q=80&w=800',
    description: 'Host pre-wedding dinners, anniversaries, or corporate banquets at Green Laziz with personalized royal décor.'
  },
  {
    id: 'gl-06',
    title: 'The Artisanal Kitchen Cabin',
    category: 'interior',
    image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&q=80&w=800',
    description: 'Where hygienic standards meet expert gastronomy; clean, well-orchestrated kitchen preparing world-class meals.'
  },
  {
    id: 'gl-07',
    title: 'Gold Gilded Desserts',
    category: 'dishes',
    image: 'https://images.unsplash.com/photo-1587314168485-3236d6710814?auto=format&fit=crop&q=80&w=800',
    description: 'Traditional Shahi Tukda premium desserts topped with actual edible silver and gold flakes and dense saffron cream.'
  },
  {
    id: 'gl-08',
    title: 'Premium Candlelight Setup',
    category: 'dining',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&q=80&w=800',
    description: 'Romantic tables specifically decorated with rose petals, glass crystals and candles for custom bookings.'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rv-01',
    name: 'Rajeev Ranjan',
    designation: 'Local Food Critic & Blogger',
    comment: 'Green Laziz has completely elevated Begusarais culinary scene. The Zafrani Paneer Tikka melts like butter, and the ambiance is extremely premium—comparable to the finest 5-star properties in Patna or Delhi.',
    rating: 5,
    date: 'May 14, 2026',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'rv-02',
    name: 'Anjali Sharma',
    designation: 'Family Dining Regular',
    comment: 'We celebrate all our family events here now. Ajay Jhas attention to hygiene and warm hospitality is unparalleled. The kids absolutely adore the Chinese Noodles while grandpas favorite is the Dal Makhani.',
    rating: 5,
    date: 'April 28, 2026',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'rv-03',
    name: 'Vikash Kumar Sinha',
    designation: 'Tech Consultant',
    comment: 'The online reservation works seamlessly. When we arrived, our emerald-hued round table was beautifully set with custom namecards. Exceptional service, high-speed staff, and the majestic Shahi Dum Biryani is a solid 10/10.',
    rating: 5,
    date: 'June 03, 2026',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150'
  },
  {
    id: 'rv-04',
    name: 'Meenakshi Kumari',
    designation: 'Social Event Organiser',
    comment: 'We hosted a kitty party of 45 people. The green and gold themed dining hall was immaculate. Their catering service is state of the art! The beverages, particularly the mint mojitos and cardamon lassi, were phenomenal.',
    rating: 5,
    date: 'May 30, 2026',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150'
  }
];

export const STATS = [
  { id: 'st-1', label: 'Happy Customers', value: '1000+', suffix: 'Weekly', icon: 'Smile' },
  { id: 'st-2', label: 'Fresh Ingredients', value: '100%', suffix: 'Daily Source', icon: 'Leaf' },
  { id: 'st-3', label: 'Premium Masters', value: '12+', suffix: 'Expert Chefs', icon: 'Utensils' },
  { id: 'st-4', label: 'Hygiene Checklist', value: '5-Star', suffix: 'Hygienic Kitchen', icon: 'ShieldCheck' },
  { id: 'st-5', label: 'Service Quality', value: 'Fast', suffix: 'Warm Hospitality', icon: 'Sparkles' },
  { id: 'st-6', label: 'Environment', value: 'Family', suffix: 'Safe & Premium', icon: 'Heart' }
];

export const BUFFET_PACKAGES: BuffetPackage[] = [
  {
    id: 'bf-01',
    name: 'Imperial Silver Feast',
    pricePerPlate: 549,
    minGuests: 30,
    description: 'Perfect for elegant birthdays and intimate family reunions.',
    features: [
      '1 Soup + 2 Starters',
      '3 Main Course Delights',
      'Assorted Tandoori Breads',
      '1 Saffron Biryani Choice',
      '1 Hot Dessert with Rabdi',
      'Complimentary Soft Beverages',
      'Standard Premium Table Décor'
    ]
  },
  {
    id: 'bf-02',
    name: 'Royale Emerald Banquet',
    pricePerPlate: 749,
    minGuests: 50,
    description: 'Our signature package for major anniversaries, pre-wedding events, and elite corporate dining.',
    features: [
      '2 Soups + 4 Premium Starters',
      'Paneer Delight + 3 Special Veg Cuisines',
      'Hakka Chinese Specialty Station',
      'Double Layers Sealed Saffron Biryani',
      '2 Premium Warm & Cold Desserts',
      'Crafted Mint Mojitos & Lassi Bar',
      'VIP Seating & Gold Accent Décor',
      'Dedicated Royal Service Managers'
    ]
  }
];

export const OPENING_HOURS = [
  { days: 'Monday - Friday', hours: '11:00 AM - 11:00 PM' },
  { days: 'Saturday - Sunday', hours: '10:30 AM - 11:30 PM' },
  { days: 'Special Event Bookings', hours: 'Available 24/7 (On Request)' }
];
