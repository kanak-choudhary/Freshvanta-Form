export const productsData = [
  {
    id: 'buffalo-milk',
    name: 'Premium Buffalo Milk',
    tagline: 'Rich, thick, high-cream organic milk',
    description: 'Fresh glass bottle milk sourced from premium pasture-raised buffaloes. Exceptionally rich creaminess, high calcium, and thick texture perfect for gourmet dairy needs.',
    price: '₹60',
    unit: '1 Liter Glass Bottle',
    badge: 'Premium Buffalo Milk',
    gradient: 'from-[#A8D5CF] to-[#BFE6E0]',
    imagePath: '/milk-bottle.jpg'
  },
  {
    id: 'cow-milk',
    name: 'Fresh Cow Milk',
    tagline: 'Pure A2 grass-fed organic milk',
    description: 'Fresh glass bottle milk sourced from A2 organic grass-fed cows. Zero additives, light and nutrient-rich, ideal for daily family wellness.',
    price: '₹50',
    unit: '1 Liter Glass Bottle',
    badge: 'Fresh Cow Milk',
    gradient: 'from-[#A8D5CF] to-[#BFE6E0]',
    imagePath: '/milk-bottle.jpg'
  },
  {
    id: 'paneer',
    name: 'Artisan Fresh Paneer',
    tagline: 'Soft, creamy, high-protein cottage cheese',
    description: 'Crafted fresh daily, pressed to perfection. Delicate texture and rich milky aroma that melts in your mouth.',
    price: '₹160',
    unit: '400 Gram Vacuum Pack',
    badge: 'Pure Organic',
    gradient: 'from-[#D9D9D9] to-[#FFFFFF]',
    svgPath: `
      <svg viewBox="0 0 100 120" class="w-40 h-40 mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="paneerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFFFFF" />
            <stop offset="100%" stop-color="#F6F4EB" />
          </linearGradient>
        </defs>
        <!-- Clay plate -->
        <ellipse cx="50" cy="90" rx="35" ry="12" fill="#ECE9DD" stroke="#D9D9D9" strokeWidth="1" />
        <!-- Paneer Cubes stacked -->
        <!-- Block 1 -->
        <path d="M25 75 L55 70 L60 85 L30 90 Z" fill="url(#paneerGrad)" stroke="#E5E0CE" strokeWidth="1" />
        <!-- Block 2 -->
        <path d="M40 55 L70 50 L75 65 L45 70 Z" fill="url(#paneerGrad)" stroke="#E5E0CE" strokeWidth="1" />
        <!-- Main centerpiece block -->
        <path d="M30 65 H55 V80 H30 Z" fill="url(#paneerGrad)" stroke="#D4CDB7" strokeWidth="1" />
        <path d="M30 65 L45 50 H70 L55 65 Z" fill="#FBFBFA" stroke="#D4CDB7" strokeWidth="1" />
        <path d="M55 65 L70 50 V65 L55 80 Z" fill="#EAE7DB" stroke="#D4CDB7" strokeWidth="1" />
        <!-- Garnish Mint Leaves -->
        <path d="M42 45 C38 40 45 35 48 38 C51 35 58 40 54 45 C50 48 44 48 42 45 Z" fill="#3D7C78" opacity="0.8" />
      </svg>
    `
  },
  {
    id: 'butter',
    name: 'Churned Farm Butter',
    tagline: 'Traditional golden churned butter',
    description: 'Slow-churned from fresh cultured cream. Rich golden color, lightly salted, and exceptionally smooth spreadability.',
    price: '₹140',
    unit: '250 Gram Block',
    badge: 'Cultured',
    gradient: 'from-[#F8F6EE] to-[#EAE7DB]',
    svgPath: `
      <svg viewBox="0 0 100 120" class="w-40 h-40 mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="butterGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFFAEA" />
            <stop offset="50%" stop-color="#F7E6AF" />
            <stop offset="100%" stop-color="#DEC377" />
          </linearGradient>
        </defs>
        <!-- Wooden Board -->
        <path d="M15 85 C15 80 85 80 85 85 L80 98 C80 102 20 102 20 98 Z" fill="#87B5AF" opacity="0.4" />
        <ellipse cx="50" cy="85" rx="36" ry="8" fill="#3D7C78" opacity="0.3" />
        <!-- Butter Block -->
        <path d="M25 65 L65 55 L75 70 L35 80 Z" fill="url(#butterGrad)" />
        <path d="M25 65 L35 80 V90 L25 75 Z" fill="#ECCB6A" />
        <path d="M35 80 L75 70 V80 L35 90 Z" fill="#D6B352" />
        <!-- Butter curl on top -->
        <path d="M45 52 C50 45 55 50 50 55" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>
    `
  },
  {
    id: 'cheese',
    name: 'Reserve Cheddar Cheese',
    tagline: 'Artisanal aged sharp cheddar',
    description: 'Aged for 12 months in caves. Boasts a rich, crumbly texture, sharp flavor notes, and a satisfying hazelnut finish.',
    price: '₹350',
    unit: '200 Gram Block',
    badge: '12m Cave Aged',
    gradient: 'from-[#3D7C78] to-[#A8D5CF]',
    svgPath: `
      <svg viewBox="0 0 100 120" class="w-40 h-40 mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cheeseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFDD7A" />
            <stop offset="100%" stop-color="#F2AE2B" />
          </linearGradient>
        </defs>
        <!-- Premium Plate -->
        <ellipse cx="50" cy="90" rx="38" ry="12" fill="none" stroke="#A8D5CF" strokeWidth="1.5" />
        <!-- Cheese Wedge -->
        <path d="M25 78 L65 40 L78 80 Z" fill="url(#cheeseGrad)" />
        <!-- Cheese Side Wall -->
        <path d="M78 80 L65 40 V52 L78 92 Z" fill="#D99312" />
        <!-- Cheese Holes (Luxury detail) -->
        <circle cx="45" cy="68" r="4" fill="#0D2B4D" opacity="0.15" />
        <circle cx="58" cy="62" r="3" fill="#0D2B4D" opacity="0.15" />
        <circle cx="38" cy="74" r="2.5" fill="#0D2B4D" opacity="0.15" />
        <circle cx="50" cy="78" r="3.5" fill="#0D2B4D" opacity="0.15" />
      </svg>
    `
  },
  {
    id: 'curd',
    name: 'Probiotic Farm Curd',
    tagline: 'Thick, creamy, set yogurt',
    description: 'Set traditionally in clay pots. Loaded with active live cultures that support gut health and offer refreshing creaminess.',
    price: '₹80',
    unit: '500 Gram Clay Pot',
    badge: 'Probiotic',
    gradient: 'from-[#0D2B4D] to-[#3D7C78]',
    svgPath: `
      <svg viewBox="0 0 100 120" class="w-40 h-40 mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="clayGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#D5A07A" />
            <stop offset="100%" stop-color="#A56338" />
          </linearGradient>
          <linearGradient id="yogurtGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#FFFFFF" />
            <stop offset="100%" stop-color="#FAF8F0" />
          </linearGradient>
        </defs>
        <!-- Clay Pot Base -->
        <path d="M30 45 C30 45 20 60 20 85 C20 100 30 105 50 105 C70 105 80 100 80 85 C80 60 70 45 70 45 Z" fill="url(#clayGrad)" />
        <!-- Clay Rim -->
        <ellipse cx="50" cy="45" rx="20" ry="6" fill="#A56338" stroke="#8A4A22" strokeWidth="1" />
        <!-- Inside Curd (thick white cream filling the pot) -->
        <ellipse cx="50" cy="45" rx="17" ry="4.5" fill="url(#yogurtGrad)" />
        <!-- Earthen Pattern Outline -->
        <path d="M22 75 C30 85 70 85 78 75" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="1.5" strokeDasharray="3 3" />
      </svg>
    `
  },
  {
    id: 'ghee',
    name: 'Golden A2 Cow Ghee',
    tagline: 'Granular, clarified butter elixir',
    description: 'Slow-cooked in small batches using traditional Bilona method. Highly aromatic, rich in vitamins, and lactose-free.',
    price: '₹650',
    unit: '500 ml Glass Jar',
    badge: 'Bilona Method',
    gradient: 'from-[#A8D5CF] to-[#3D7C78]',
    svgPath: `
      <svg viewBox="0 0 100 120" class="w-40 h-40 mx-auto" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="gheeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FFEBB3" />
            <stop offset="50%" stop-color="#FFCE54" />
            <stop offset="100%" stop-color="#DE9E00" />
          </linearGradient>
          <linearGradient id="jarGlass" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#FFFFFF" stop-opacity="0.5" />
            <stop offset="30%" stop-color="#FFFFFF" stop-opacity="0.1" />
            <stop offset="90%" stop-color="#FFFFFF" stop-opacity="0.0" />
            <stop offset="100%" stop-color="#FFFFFF" stop-opacity="0.4" />
          </linearGradient>
        </defs>
        <!-- Golden Ghee Liquid Inside -->
        <path d="M32 40 C32 40 28 50 28 85 C28 100 38 105 50 105 C62 105 72 100 72 85 C72 50 68 40 68 40 Z" fill="url(#gheeGrad)" />
        <!-- Glass Jar Contour Outline -->
        <path d="M32 40 C32 40 28 50 28 85 C28 100 38 105 50 105 C62 105 72 100 72 85 C72 50 68 40 68 40 Z" fill="url(#jarGlass)" stroke="rgba(255,255,255,0.7)" strokeWidth="1.5" />
        <!-- Jar Rim -->
        <ellipse cx="50" cy="38" rx="16" ry="4" fill="none" stroke="rgba(255,255,255,0.8)" strokeWidth="1" />
        <!-- Gold Metal Cap -->
        <path d="M33 32 H67 V37 H33 Z" fill="#DE9E00" stroke="#B88000" strokeWidth="0.5" />
        <ellipse cx="50" cy="32" rx="17" ry="3.5" fill="#FFCE54" />
        <!-- Vintage Luxury Label -->
        <rect x="36" y="55" width="28" height="24" rx="2" fill="#0D2B4D" stroke="#A8D5CF" strokeWidth="0.5" />
        <text x="50" y="66" font-family="'Playfair Display', serif" font-size="5" fill="#FFCE54" font-weight="bold" text-anchor="middle">A2 GHEE</text>
        <text x="50" y="73" font-family="'Inter', sans-serif" font-size="3" fill="#FFFFFF" text-anchor="middle">100% PURE</text>
      </svg>
    `
  }
];
