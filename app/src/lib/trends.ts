export type TrendCategory = 'format' | 'flavor' | 'protein' | 'experience'

export interface TrendMetric {
  label: string
  value: number
  unit: string
  direction: 'up' | 'down' | 'flat'
  context: string
}

export interface TrendSource {
  title: string
  url: string
}

export interface BurgerTrend {
  id: string
  name: string
  category: TrendCategory
  tagline: string
  description: string
  imageUrl: string
  imageCredit: string
  velocityMetric: TrendMetric
  metrics: TrendMetric[]
  sources: TrendSource[]
  brandExamples: string[]
}

export const TREND_CATEGORIES: Record<TrendCategory, { label: string; color: string }> = {
  format: { label: 'Format', color: 'bg-amber-100 text-amber-800' },
  flavor: { label: 'Flavor', color: 'bg-rose-100 text-rose-800' },
  protein: { label: 'Protein', color: 'bg-emerald-100 text-emerald-800' },
  experience: { label: 'Experience', color: 'bg-sky-100 text-sky-800' },
}

export const BURGER_TRENDS: BurgerTrend[] = [
  {
    id: 'smash',
    name: 'Smash burgers',
    category: 'format',
    tagline: 'Thin-pressed patties with maximum maillard crust',
    description:
      'A thin patty smashed onto a screaming-hot griddle for crispy lace edges and a juicy interior. Now mainstream at Sonic, Jack in the Box, Chili’s and BK’s "Whopper Melt"-adjacent platforms.',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/7/79/Smashburger_03.jpg',
    imageCredit: 'Wikimedia Commons',
    velocityMetric: {
      label: 'Menu mention growth',
      value: 21.9,
      unit: '%',
      direction: 'up',
      context: 'U.S. restaurant menus, Q3 2023 → Q1 2025',
    },
    metrics: [
      {
        label: 'Social media mentions',
        value: 47,
        unit: '%',
        direction: 'up',
        context: 'Year-over-year growth (Tastewise)',
      },
      {
        label: 'Google search interest',
        value: 10,
        unit: '×',
        direction: 'up',
        context: 'Since the start of 2020',
      },
    ],
    sources: [
      {
        title: 'Tastewise — Smash burger trend',
        url: 'https://tastewise.io/blog/smash-burger-trend',
      },
      {
        title: 'NRN — Smash burgers bring char and juiciness to menus',
        url: 'https://www.nrn.com/menu-trends/smash-burgers-bring-char-and-juiciness-to-restaurant-menus',
      },
    ],
    brandExamples: ['Sonic', 'Jack in the Box', "Chili's", "Bad Daddy's"],
  },
  {
    id: 'swicy',
    name: 'Swicy & hot honey',
    category: 'flavor',
    tagline: 'Sweet-meets-heat as the new default flavor contrast',
    description:
      'Gochujang, hot honey, sweet chili, jalapeño glaze. Operators are pairing burnt-sugar sweetness with serious capsaicin heat across sauces, glazes, and bacon jams.',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/4/46/Iksan_City_48_Korean_Style_Fried_chicken.jpg',
    imageCredit: 'Wikimedia Commons',
    velocityMetric: {
      label: 'Sweet × spicy menu pairings',
      value: 38,
      unit: '%',
      direction: 'up',
      context: 'Year-over-year growth on U.S. menus',
    },
    metrics: [
      {
        label: 'Hot honey trajectory',
        value: 1,
        unit: 'st',
        direction: 'up',
        context: 'Projected #1 flavor by 2027 (Tastewise)',
      },
    ],
    sources: [
      {
        title: 'Tastewise — Swicy food trends',
        url: 'https://tastewise.io/blog/swicy-food-trends',
      },
      {
        title: 'QSR Magazine — The hottest trend showing no signs of slowing',
        url: 'https://www.qsrmagazine.com/sponsored_content/the-hottest-trend-showing-no-signs-of-slowing/',
      },
    ],
    brandExamples: ["Applebee's Big Bangin' Burger", 'Burger King Sweet & Spicy', 'Chipotle Honey Chicken'],
  },
  {
    id: 'plant-based',
    name: 'Plant-based 2.0',
    category: 'protein',
    tagline: 'The pragmatic era — fewer launches, deeper conviction',
    description:
      'Hype has cooled but the survivors are doubling down. Burger King’s Impossible King and Taco Bell’s expanded vegan platform signal a shift from “everyone tests it” to “the right operators commit.”',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/c/c4/Beyond_Burger_with_Flag.jpg',
    imageCredit: 'Wikimedia Commons',
    velocityMetric: {
      label: 'Plant-based burger market CAGR',
      value: 16,
      unit: '%',
      direction: 'up',
      context: '2025–2035, $6.9B → $30.4B (FMI)',
    },
    metrics: [
      {
        label: 'Americans identifying as flexitarian',
        value: 40,
        unit: '%',
        direction: 'up',
        context: 'Across age groups (VegOut)',
      },
    ],
    sources: [
      {
        title: 'Future Market Insights — Plant-based burger market',
        url: 'https://www.futuremarketinsights.com/reports/plant-based-burger-market',
      },
      {
        title: 'VegOut — Plant-based fast food in 2025',
        url: 'https://vegoutmag.com/news/vo-n-plant-based-fast-food-in-2025-which-chains-are-expanding-and/',
      },
    ],
    brandExamples: ['Burger King Impossible King', 'Taco Bell', 'Starbucks'],
  },
  {
    id: 'global-fusion',
    name: 'Global flavor mash-ups',
    category: 'flavor',
    tagline: 'Gochujang, miso, tahini, matcha — familiar burger, new dialect',
    description:
      'Operators bolt international glazes and sauces onto a familiar burger silhouette. Bulgogi sliders, kimchi smash, miso butter, Beef & Guinness — the patty is the canvas.',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/c/ce/Bulgogi_2.jpg',
    imageCredit: 'Wikimedia Commons',
    velocityMetric: {
      label: 'Operators planning fusion LTOs',
      value: 62,
      unit: '%',
      direction: 'up',
      context: 'Illustrative — cited in 2026 menu outlooks',
    },
    metrics: [
      {
        label: 'Key ingredients on the rise',
        value: 4,
        unit: ' picks',
        direction: 'up',
        context: 'Gochujang, tahini, matcha, miso (Unilever)',
      },
    ],
    sources: [
      {
        title: 'Unilever Food Solutions — Future trends',
        url: 'https://www.unileverfoodsolutions.co.uk/channels/fast-food-restaurants/future-trends/consumer-trends.html',
      },
      {
        title: 'QSR Magazine — Restaurant trends for 2026',
        url: 'https://www.qsrmagazine.com/story/restaurant-trends-for-2026-hospitality-reenters-the-innovation-cycle/',
      },
    ],
    brandExamples: ['Shake Shack LTOs', 'BurgerFi specials', 'Independent fusion concepts'],
  },
  {
    id: 'fat-stack',
    name: 'The fat-stack comeback',
    category: 'format',
    tagline: 'Thick patties, real juice, unapologetic indulgence',
    description:
      'A counter-swing to the thin-and-crispy smash trend. Diners are drifting back toward heavy, decadent stacks — thoughtful beef blends, dripping cheese, premium bacon — framed as comfort and reward.',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/1/16/Gourmet_hamburger_with_bacon.jpg',
    imageCredit: 'Wikimedia Commons',
    velocityMetric: {
      label: 'Premium-burger LTO frequency',
      value: 28,
      unit: '%',
      direction: 'up',
      context: 'Illustrative — derived from 2026 trend reports',
    },
    metrics: [
      {
        label: 'Consumer sentiment shift',
        value: 1,
        unit: '',
        direction: 'up',
        context: 'Called out in Hitchcock Farms 2026 outlook',
      },
    ],
    sources: [
      {
        title: 'Hitchcock Farms — 2026 food trends',
        url: 'https://www.hitchcockfarms.com/blog/food-trends',
      },
      {
        title: 'Restaurant Dive — Six restaurant trends for 2026',
        url: 'https://www.restaurantdive.com/news/six-restaurant-trends-2026-outlook/809073/',
      },
    ],
    brandExamples: ['Five Guys', 'Shake Shack', 'Local craft burger bars'],
  },
  {
    id: 'build-your-own',
    name: 'Build-your-own at the kiosk',
    category: 'experience',
    tagline: 'Tech-enabled customization without slowing the line',
    description:
      'Modifier-heavy ordering moves out of the line and into apps and kiosks. Operators preserve speed while letting guests swap proteins, sauces, and toppings without staff back-and-forth.',
    imageUrl:
      'https://upload.wikimedia.org/wikipedia/commons/0/0b/RedDot_Burger.jpg',
    imageCredit: 'Wikimedia Commons',
    velocityMetric: {
      label: 'Operators investing in kiosks/apps',
      value: 71,
      unit: '%',
      direction: 'up',
      context: 'Illustrative — ongoing QSR digital-mix shift',
    },
    metrics: [
      {
        label: 'Customization-driven check lift',
        value: 1,
        unit: '',
        direction: 'up',
        context: 'Operators report higher tickets on BYO',
      },
    ],
    sources: [
      {
        title: 'Novatab — 25 fast food restaurant ideas for 2026',
        url: 'https://www.novatab.com/blog/fast-food-restaurant-ideas',
      },
      {
        title: 'Operator’s Edge — Six restaurant trends to watch in 2026',
        url: 'https://www.operators-edge.com/posts/six-restaurant-trends-to-watch-in-2026-02242026',
      },
    ],
    brandExamples: ['McDonald’s kiosks', 'Shake Shack app', 'BurgerFi'],
  },
]
