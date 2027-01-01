import heroCampaign from '../assets/images/queen_studio_hero_1798789865476.jpg';
import eveningGownImg from '../assets/images/dress_evening_gown_1798789864894.jpg';
import cocktailMidiImg from '../assets/images/dress_cocktail_midi_1798789865538.jpg';
import linenDaywearImg from '../assets/images/dress_linen_daywear_1798789865641.jpg';
import festiveCoutureImg from '../assets/images/dress_festive_couture_1798789866678.jpg';
import accessoriesEditImg from '../assets/images/queen_accessories_edit_1798789866209.jpg';
import type {Product, ProductCategory} from '../types/store';

export const HERO_IMAGE = heroCampaign;

export const FREE_SHIPPING_THRESHOLD = 250;
export const STANDARD_SHIPPING_FEE = 18;

export const CATEGORIES: ProductCategory[] = [
  'All',
  'Evening Gowns',
  'Cocktail & Midi',
  'Daywear',
  'Festive Couture',
  'Accessories',
  'Bespoke Atelier',
];

export const PRODUCTS: Product[] = [
  {
    id: 'qs-valerie-gown',
    name: 'Valerie Draped Satin Gown',
    category: 'Evening Gowns',
    price: 420,
    compareAtPrice: 485,
    image: eveningGownImg,
    imageAlt: 'Valerie draped emerald-black liquid satin evening gown displayed on a minimalist plinth',
    tagline: 'Bias-cut silk satin with hand-pleated bodice',
    description:
      'Cut from fluid mulberry silk satin that traces the silhouette effortlessly, the Valerie Gown features a sculptural draped waist and a softly cascading floor-length hem suited for black-tie evenings and winter galas.',
    fabric: '100% Mulberry Silk Satin · Fully lined in cupro',
    care: 'Specialist dry clean only',
    fitNote: 'True to size · Floor length (152 cm shoulder to hem)',
    availability: 'Limited Run',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      {name: 'Emerald Noir', hex: '#1E332B'},
      {name: 'Royal Plum', hex: '#5A1E30'},
      {name: 'Midnight Ink', hex: '#1B1E26'},
    ],
    details: [
      'Hand-draped asymmetrical pleating through the waist',
      'Concealed center-back zip with silk-covered hook closure',
      'Interior boned bodice for effortless strapless-feel support',
      'Sustainably woven silk with subtle luminous sheen',
    ],
    featuredRank: 1,
    isNew: true,
  },
  {
    id: 'qs-claire-midi',
    name: 'Claire Pleated Cocktail Midi',
    category: 'Cocktail & Midi',
    price: 265,
    image: cocktailMidiImg,
    imageAlt: 'Claire ivory champagne off-shoulder pleated cocktail midi dress in natural studio light',
    tagline: 'Off-shoulder folded wrap with accordion skirt',
    description:
      'Crafted for sunlit receptions and evening toasts, the Claire Midi balances crisp architectural pleats with a softly wrapped off-shoulder neckline that frames the collarbone cleanly.',
    fabric: 'Matte Silk-Crepe Blend · Breathable cotton voile lining',
    care: 'Dry clean or cool steam gently',
    fitNote: 'Fitted waist with fluid pleated skirt · Mid-calf length',
    availability: 'In Stock',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      {name: 'Champagne Ivory', hex: '#EAE3D6'},
      {name: 'Blush Quartz', hex: '#D8BFC0'},
      {name: 'Obsidian', hex: '#1D1C1B'},
    ],
    details: [
      'Cross-folded neckline with silicone grip stay tape',
      'Knife-pleated midi skirt engineered to hold shape',
      'Discreet side-seam zip for uninterrupted lines',
      'Lightweight travel-friendly drape',
    ],
    featuredRank: 2,
    isNew: true,
  },
  {
    id: 'qs-elena-linen',
    name: 'Elena Belted Linen Shirt Dress',
    category: 'Daywear',
    price: 168,
    image: linenDaywearImg,
    imageAlt: 'Elena tailored sage-oatmeal belted linen shirt dress styled cleanly against an off-white wall',
    tagline: 'European flax linen tailored for effortless poise',
    description:
      'Your refined everyday uniform. Woven from breathable Belgian flax linen with structured rolled cuffs, tonal mother-of-pearl buttons, and a waist-cinching D-ring sash belt.',
    fabric: '100% Certified European Flax Linen',
    care: 'Cold gentle wash, hang dry in shade',
    fitNote: 'Relaxed tailored fit · Below-knee length',
    availability: 'In Stock',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    colors: [
      {name: 'Sage Oatmeal', hex: '#B9B9AA'},
      {name: 'Warm Chalk', hex: '#ECE9E2'},
      {name: 'Espresso', hex: '#3A302B'},
    ],
    details: [
      'Deep concealed side pockets built into the skirt seams',
      'Natural mother-of-pearl front button placket',
      'Adjustable matching linen sash with brushed nickel D-ring',
      'Pre-washed for soft drape from the very first wear',
    ],
    featuredRank: 3,
    isNew: false,
  },
  {
    id: 'qs-meera-anarkali',
    name: 'Meera Zari Festive Anarkali',
    category: 'Festive Couture',
    price: 540,
    compareAtPrice: 610,
    image: festiveCoutureImg,
    imageAlt: 'Meera deep plum and antique gold embroidered festive anarkali gown with sheer organza drape',
    tagline: 'Heirloom plum silk with hand-worked antique zari',
    description:
      'An ode to celebratory craftsmanship. Hand-embroidered over 42 artisan hours in deep plum silk georgette, finished with antique gold floral zari motifs and a featherlight scalloped organza dupatta.',
    fabric: 'Pure Silk Georgette & Hand-Woven Organza Dupatta',
    care: 'Dry clean only · Store flat in muslin bag',
    fitNote: 'Structured bodice with 16-panel flared skirt',
    availability: 'Limited Run',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'Custom'],
    colors: [
      {name: 'Imperial Plum', hex: '#4B1F36'},
      {name: 'Antique Ivory', hex: '#EAE1D2'},
      {name: 'Crimson Silk', hex: '#6E1E24'},
    ],
    details: [
      '16-panel kalidar flare lined in soft mulmul silk',
      'Hand-applied antique gold zari and delicate beadwork',
      'Matching sheer organza drape with hand-knotted tassels',
      'Complimentary minor hem tailoring included',
    ],
    featuredRank: 4,
    isNew: true,
  },
  {
    id: 'qs-atelier-accessories',
    name: 'Maison Mini Bag & Soirée Set',
    category: 'Accessories',
    price: 295,
    image: accessoriesEditImg,
    imageAlt: 'Structured burgundy calfskin mini handbag paired with brushed gold hoops, champagne silk scarf, and metallic heels',
    tagline: 'Structured calfskin top-handle with brass finishings',
    description:
      'The complete finishing touch curated by Queen Studio. Anchored by our sculptural full-grain calfskin mini handbag in signature plum, accompanied by brushed gold vermeil hoops and a rolled-edge mulberry silk scarf.',
    fabric: 'Full-Grain Italian Calfskin · 18k Gold Vermeil · Silk Twill',
    care: 'Wipe leather gently with dry cloth · Store in dust bag',
    fitNote: 'One Size · Bag fits phone, cardholder & evening essentials',
    availability: 'In Stock',
    sizes: ['One Size'],
    colors: [
      {name: 'Signature Plum', hex: '#5A1E30'},
      {name: 'Noir Leather', hex: '#1E1D1C'},
      {name: 'Champagne Gold', hex: '#C6B08A'},
    ],
    details: [
      'Removable crossbody leather strap included with top-handle bag',
      'Hypoallergenic brushed 18k gold vermeil sculptural hoops',
      '70 × 70 cm hand-rolled champagne silk twill scarf',
      'Arrives in a keepsake linen-wrapped Queen Studio box',
    ],
    featuredRank: 5,
    isNew: false,
  },
  {
    id: 'qs-bespoke-commission',
    name: 'Bespoke Made-to-Measure Dress',
    category: 'Bespoke Atelier',
    price: 680,
    imageAlt: 'Queen Studio Bespoke Atelier made-to-measure dress commission card',
    isAtelierCard: true,
    tagline: 'Private silhouette, fabric swatch & fitting service',
    description:
      'Work directly with our master pattern makers to commission a one-of-one bridal dress, reception gown, or tailored ensemble cut to your exact measurements. Includes fabric swatch mailing and two dedicated fittings.',
    fabric: 'Choice of Duchesse Satin, Silk Organza, Velvet, or Raw Silk',
    care: 'Tailored garment bag & lifetime seam pressing included',
    fitNote: 'Cut strictly to your submitted bust, waist, hip & height profile',
    availability: 'Made to Measure',
    sizes: ['Custom'],
    colors: [
      {name: 'Atelier Ivory', hex: '#F0ECE4'},
      {name: 'Queen Plum', hex: '#5A1E30'},
      {name: 'Obsidian Silk', hex: '#171614'},
      {name: 'Deep Emerald', hex: '#1D352D'},
    ],
    details: [
      'Complimentary swatch folio dispatched within 48 hours',
      'Dedicated video or in-studio pattern consultation',
      'Two muslin/final fitting adjustments guaranteed',
      'Completed in 3–4 weeks from final sketch confirmation',
    ],
    featuredRank: 6,
    isNew: true,
  },
];

export const SIZE_GUIDE_ROWS = [
  {size: 'XS', bust: '80–83', waist: '62–65', hip: '88–91', us: '0–2'},
  {size: 'S', bust: '84–88', waist: '66–70', hip: '92–96', us: '4'},
  {size: 'M', bust: '89–93', waist: '71–75', hip: '97–101', us: '6–8'},
  {size: 'L', bust: '94–99', waist: '76–81', hip: '102–107', us: '10–12'},
  {size: 'XL', bust: '100–106', waist: '82–88', hip: '108–114', us: '14'},
];

export const TESTIMONIALS = [
  {
    quote:
      'I ordered the Valerie Gown six days before a black-tie fundraiser. The drape needed zero alterations, and the silk felt unmistakably substantial in person.',
    name: 'Ananya Krishnan',
    role: 'Architect',
    city: 'Chennai',
  },
  {
    quote:
      'Our bridal reception required three coordinated festive looks. Queen Studio matched every zari tone accurately and delivered two days ahead of schedule.',
    name: 'Claire Deschamps',
    role: 'Gallery Director',
    city: 'London',
  },
  {
    quote:
      'The Elena linen dress has replaced half my work wardrobe—crisp collar structure, real pockets, and effortless wash-and-hang care.',
    name: 'Nadia Al-Mansoor',
    role: 'Product Lead',
    city: 'Dubai',
  },
];
