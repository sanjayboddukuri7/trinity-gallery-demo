// The four photographer models. Studios, names, prices and reviews are made up for the prototype.
// Photos are free-to-use images from Unsplash (https://unsplash.com/license), credited to each photographer.

export interface Photo {
  id: string; // Unsplash photo id, e.g. "photo-1610173827043-9db50e0d8ef9"
  by: string; // Unsplash username
  title: string;
  album: string;
}

export interface Model {
  slug: string;
  kind: string;
  usedBy: string;
  studio: string;
  photographer: string;
  city: string;
  theme: {
    bg: string; // CSS colour
    text: string;
    muted: string;
    accent: string;
    accentText: string;
    card: string;
    line: string;
    display: string; // font-family
    dark: boolean;
  };
  hero: { title: string; text: string; slides: number[] };
  albums: string[];
  photos: Photo[];
  about: { text: string; stats: { v: string; l: string }[]; photo: number };
  packages: { name: string; price: string; note: string; items: string[]; popular?: boolean }[];
  reviews: { text: string; name: string }[];
  enquiry: { button: string; dateLabel: string };
}

export const photoUrl = (id: string, w: number) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=75`;
export const creditUrl = (user: string) => `https://unsplash.com/@${user}?utm_source=trinity_gallery_prototype&utm_medium=referral`;
export const UNSPLASH = 'https://unsplash.com/?utm_source=trinity_gallery_prototype&utm_medium=referral';

export const MODELS: Model[] = [
  {
    slug: 'wedding',
    kind: 'Wedding photographer',
    usedBy: 'Wedding and pre-wedding photographers, cinematographers',
    studio: 'Lens & Vows',
    photographer: 'Arvind Rao',
    city: 'Hyderabad',
    theme: {
      bg: '#FBF6EF', text: '#2B1A14', muted: '#7A665A', accent: '#8C2F39', accentText: '#FFFFFF', card: '#FFFFFF', line: '#EADFD2',
      display: '"Cormorant Garamond", Georgia, serif', dark: false,
    },
    hero: { title: 'Every wedding is a story.', text: 'Candid, colourful and full of emotion: wedding photography across South India and destination weddings.', slides: [1, 5, 11, 0] },
    albums: ['Bride & Groom', 'Ceremony', 'Details', 'Décor'],
    photos: [
      { id: 'photo-1610173827043-9db50e0d8ef9', by: 'theweddingfocus', title: 'Bride in red and gold', album: 'Bride & Groom' },
      { id: 'photo-1587271636175-90d58cdad458', by: 'amishthakkar', title: 'Under the floral canopy', album: 'Ceremony' },
      { id: 'photo-1621801306185-8c0ccf9c8eb8', by: 'lovearya', title: 'Henna hands', album: 'Details' },
      { id: 'photo-1772127822562-a898d9f5733c', by: 'viditgoswami', title: 'Outdoor ceremony setup', album: 'Décor' },
      { id: 'photo-1722952934708-749c22eb2e58', by: 'artosuraj', title: 'Bride and groom', album: 'Bride & Groom' },
      { id: 'photo-1630526720753-aa4e71acf67d', by: 'studiowilliams', title: 'By the river', album: 'Bride & Groom' },
      { id: 'photo-1587271407850-8d438ca9fdf2', by: 'amishthakkar', title: 'The rituals', album: 'Ceremony' },
      { id: 'photo-1542042161784-26ab9e041e89', by: 'kography', title: 'The rings', album: 'Details' },
      { id: 'photo-1772127822552-ce9ef537bdcf', by: 'viditgoswami', title: 'Floral arch and aisle', album: 'Décor' },
      { id: 'photo-1735052712464-9d24b69be5f5', by: 'ikshanaproductions', title: 'A walk in the woods', album: 'Bride & Groom' },
      { id: 'photo-1783188223242-07c15cabbf18', by: 'artosuraj', title: 'Wedding attire', album: 'Details' },
      { id: 'photo-1599462616558-2b75fd26a283', by: 'mohit_0307', title: 'A quiet moment', album: 'Bride & Groom' },
      { id: 'photo-1772127822525-7eda37383b9f', by: 'viditgoswami', title: 'Reception under the stars', album: 'Décor' },
      { id: 'photo-1727430256509-0f897d6f4765', by: 'shades_by_43', title: 'Garlands and flowers', album: 'Ceremony' },
    ],
    about: {
      text: 'For twelve years I have photographed weddings the way they feel: loud, emotional and full of family. My team of four covers everything from the haldi to the bidaai, without asking you to pose for hours.',
      stats: [{ v: '350+', l: 'weddings' }, { v: '12', l: 'years' }, { v: '9', l: 'countries' }],
      photo: 4,
    },
    packages: [
      { name: 'Essential', price: '₹75,000', note: 'One day', items: ['1 photographer', 'Wedding day coverage', '400+ edited photos', 'Online gallery'] },
      { name: 'Signature', price: '₹1,60,000', note: 'Three days', items: ['2 photographers + 1 filmmaker', 'Haldi, mehendi, wedding, reception', '1,200+ edited photos', 'Wedding film (5 min)', 'Premium album'], popular: true },
      { name: 'Destination', price: 'From ₹3,00,000', note: 'Anywhere', items: ['Full team of 4', 'Travel included in India', 'Pre-wedding shoot', 'Two albums'] },
    ],
    reviews: [
      { text: 'We forgot the camera was there. Every photo feels like the day felt.', name: 'Meera & Arjun' },
      { text: 'The album made both our grandmothers cry. Worth every rupee.', name: 'Sneha & Karthik' },
    ],
    enquiry: { button: 'Check my date', dateLabel: 'Wedding date' },
  },
  {
    slug: 'portrait',
    kind: 'Portrait & fashion studio',
    usedBy: 'Portrait, fashion, modelling and headshot photographers',
    studio: 'Frame & Light',
    photographer: 'Nisha Kapoor',
    city: 'Mumbai',
    theme: {
      bg: '#0E0E0E', text: '#F4F2EE', muted: '#9C978E', accent: '#E8E2D6', accentText: '#0E0E0E', card: '#181818', line: '#2A2A2A',
      display: '"Playfair Display", Georgia, serif', dark: true,
    },
    hero: { title: 'Portraits with character.', text: 'Fashion, editorial and personal portraits from a daylight studio in Bandra.', slides: [0, 6, 3, 13] },
    albums: ['Fashion', 'Portraits', 'Black & White'],
    photos: [
      { id: 'photo-1529139574466-a303027c1d8b', by: 'endka_1', title: 'Street style', album: 'Fashion' },
      { id: 'photo-1571513722275-4b41940f54b8', by: 'aiony', title: 'White blazer', album: 'Portraits' },
      { id: 'photo-1601597565151-70c4020dc0e1', by: 'ben_scott_photography', title: 'Monochrome dress', album: 'Fashion' },
      { id: 'photo-1527203561188-dae1bc1a417f', by: 'jekafe', title: 'Profile study', album: 'Portraits' },
      { id: 'photo-1528120369764-0423708119ae', by: 'jcgellidon', title: 'Two coats', album: 'Fashion' },
      { id: 'photo-1606143412458-acc5f86de897', by: 'ali_nejatian', title: 'Soft light', album: 'Portraits' },
      { id: 'photo-1761583601042-b0ee628220f4', by: '_karsten', title: 'Glasses and rings', album: 'Black & White' },
      { id: 'photo-1633381521050-26bb467d9d5a', by: 'ttrapani', title: 'Long hair', album: 'Black & White' },
      { id: 'photo-1542513217-0b0eedf7005d', by: 'oladimeg', title: 'Warm tones', album: 'Portraits' },
      { id: 'photo-1517462964-21fdcec3f25b', by: 'ethanhaddox', title: 'Winter coat', album: 'Portraits' },
      { id: 'photo-1587987746776-302404b98970', by: 'tikh116', title: 'Black frames', album: 'Portraits' },
      { id: 'photo-1773394170852-367da194ae24', by: 'donguyenkhanhs', title: 'Pink traditional dress', album: 'Fashion' },
      { id: 'photo-1597573783009-4b9c914107da', by: 'norahutton', title: 'Black shirt', album: 'Portraits' },
      { id: 'photo-1727341557146-4abab94d0812', by: 'branislavrodman', title: 'Hidden face', album: 'Fashion' },
    ],
    about: {
      text: 'I shoot people, not poses. Whether it is a model portfolio, a book cover or your LinkedIn headshot, we spend the first twenty minutes just talking, and the photos get better for it.',
      stats: [{ v: '2,000+', l: 'portrait sessions' }, { v: '40+', l: 'fashion brands' }, { v: '8', l: 'years' }],
      photo: 3,
    },
    packages: [
      { name: 'Headshot', price: '₹6,500', note: '45 minutes', items: ['Studio session', '2 outfits', '5 retouched photos', 'Ready for LinkedIn & CV'] },
      { name: 'Portfolio', price: '₹22,000', note: 'Half day', items: ['Hair & make-up artist', '4 looks', '20 retouched photos', 'Studio + outdoor'], popular: true },
      { name: 'Brand shoot', price: 'From ₹60,000', note: 'Full day', items: ['Creative direction', 'Stylist and models on request', 'Usage rights', 'Fast delivery'] },
    ],
    reviews: [
      { text: 'Nisha made me forget I hate cameras. Best headshots I have ever had.', name: 'Rohan M., founder' },
      { text: 'Our lookbook came out cleaner than shoots twice the price.', name: 'Label Aanya, fashion brand' },
    ],
    enquiry: { button: 'Book a session', dateLabel: 'Preferred date' },
  },
  {
    slug: 'travel',
    kind: 'Travel & nature photographer',
    usedBy: 'Travel, landscape and wildlife photographers, print sellers',
    studio: 'Wanderframe',
    photographer: 'Kiran Menon',
    city: 'Kochi',
    theme: {
      bg: '#F3F1EA', text: '#1F2A22', muted: '#66705F', accent: '#2F5D46', accentText: '#FFFFFF', card: '#FFFFFF', line: '#DCDCCF',
      display: '"Space Grotesk", Inter, sans-serif', dark: false,
    },
    hero: { title: 'India, one frame at a time.', text: 'Misty tea hills, quiet rivers and old cities. Fine-art prints, photo walks and travel shoots.', slides: [0, 6, 7, 9] },
    albums: ['Kerala & tea hills', 'Mountains & lakes', 'Cities & heritage'],
    photos: [
      { id: 'photo-1491497895121-1334fc14d8c9', by: 'qriusv', title: 'Tea gardens of Munnar', album: 'Kerala & tea hills' },
      { id: 'photo-1766671965039-8bc8687390ad', by: 'anjithpaul', title: 'Lake at sunrise', album: 'Mountains & lakes' },
      { id: 'photo-1694011772133-dc4b3ff3f24f', by: 'chrysanthemum_', title: 'Through the rice fields', album: 'Kerala & tea hills' },
      { id: 'photo-1768844370016-044dd73c1a7a', by: 'sjpaul', title: 'Boats on the Ganges', album: 'Cities & heritage' },
      { id: 'photo-1455157823797-3019317cbcf0', by: 'ravipinisetti', title: 'Clouds over the plantations', album: 'Kerala & tea hills' },
      { id: 'photo-1477586957327-847a0f3f4fe3', by: 'msaditya9', title: 'Birds over the lake', album: 'Mountains & lakes' },
      { id: 'photo-1762999823430-8a1aa4ffc1a4', by: 'liuqin_h2s', title: 'Taj Mahal in the mist', album: 'Cities & heritage' },
      { id: 'photo-1542708993627-b6e5bbae43c4', by: 'hyperickz', title: 'Mountains in fog', album: 'Mountains & lakes' },
      { id: 'photo-1781940114914-c63f5c998b46', by: 'naam_ka_photographer', title: 'The blue city', album: 'Cities & heritage' },
      { id: 'photo-1629813538702-64c925934e19', by: 'navi_photography', title: 'Tea hills at dusk', album: 'Kerala & tea hills' },
      { id: 'photo-1766404891752-5730ac2fc611', by: 'sandipj', title: 'Palm-lined river', album: 'Kerala & tea hills' },
      { id: 'photo-1595433306946-233f47e4af3a', by: 'remi_anton', title: 'Green valley', album: 'Mountains & lakes' },
      { id: 'photo-1769122620093-82fb8a5351b0', by: 'aytida_jpg', title: 'Colours of the old city', album: 'Cities & heritage' },
    ],
    about: {
      text: 'I left an office job to chase light across India. Today I lead small photo walks, shoot for travel brands and hotels, and sell limited-edition prints from my travels.',
      stats: [{ v: '27', l: 'states covered' }, { v: '150+', l: 'prints sold' }, { v: '60+', l: 'photo walks' }],
      photo: 4,
    },
    packages: [
      { name: 'Fine-art print', price: 'From ₹3,500', note: 'Shipped framed', items: ['Museum-grade paper', 'A3 to A1 sizes', 'Signed and numbered'] },
      { name: 'Photo walk', price: '₹2,500', note: 'Per person', items: ['3-hour guided walk', 'Camera and phone tips', 'Max 8 people'], popular: true },
      { name: 'Hotel & travel shoot', price: 'From ₹45,000', note: '1–2 days', items: ['Property and experience photos', 'Drone on request', 'Usage rights for web and ads'] },
    ],
    reviews: [
      { text: 'The Munnar print is the first thing guests notice in our home.', name: 'Anil & Priya' },
      { text: 'Our booking enquiries went up after we used Kiran\'s photos on the website.', name: 'Riverbend Homestay' },
    ],
    enquiry: { button: 'Send enquiry', dateLabel: 'Date (optional)' },
  },
  {
    slug: 'food-product',
    kind: 'Food & product photographer',
    usedBy: 'Food, product, e-commerce and restaurant photographers',
    studio: 'Plate & Product',
    photographer: 'Farah Siddiqui',
    city: 'Bengaluru',
    theme: {
      bg: '#FFF8F1', text: '#2A1C12', muted: '#80695A', accent: '#C2531F', accentText: '#FFFFFF', card: '#FFFFFF', line: '#F0DFCF',
      display: '"Playfair Display", Georgia, serif', dark: false,
    },
    hero: { title: 'Food that looks as good as it tastes.', text: 'Menu, packaging and e-commerce photography for restaurants, cloud kitchens and D2C brands.', slides: [1, 3, 9, 5] },
    albums: ['Food', 'Spices', 'Products'],
    photos: [
      { id: 'photo-1585937421612-70a008356fbe', by: 'eastcoastkitchen', title: 'Curry in a steel bowl', album: 'Food' },
      { id: 'photo-1786227905994-235e1799292e', by: 'suryagayathri', title: 'Kerala meal with fried fish', album: 'Food' },
      { id: 'photo-1763970586854-62e14f07ae35', by: 'sofizz', title: 'Bottle on driftwood', album: 'Products' },
      { id: 'photo-1625398407796-82650a8c135f', by: 'saktheeswaran_g', title: 'Meal on a banana leaf', album: 'Food' },
      { id: 'photo-1784501025488-001592b6ee31', by: 'simpoge', title: 'Spice market', album: 'Spices' },
      { id: 'photo-1668236543090-82eba5ee5976', by: 'paul19977', title: 'Masala dosa', album: 'Food' },
      { id: 'photo-1611930022073-b7a4ba5fcccd', by: 'sud_studio', title: 'Stacked jars', album: 'Products' },
      { id: 'photo-1601050690597-df0568f70950', by: 'kabircheema', title: 'Golden samosas', album: 'Food' },
      { id: 'photo-1581600140682-d4e68c8cde32', by: 'marionb_photography', title: 'Whole spices', album: 'Spices' },
      { id: 'photo-1767114915989-c6ab3c8fc42e', by: 'chetanya_designs', title: 'Three bowls', album: 'Food' },
      { id: 'photo-1629198688000-71f23e745b6e', by: 'reubenmansell', title: 'Skincare set', album: 'Products' },
      { id: 'photo-1772730064951-89b427965dbc', by: 'dischef', title: 'Chicken tikka masala', album: 'Food' },
      { id: 'photo-1764694187688-454d172e5ca0', by: 'pavlo_talpa', title: 'Serum bottle', album: 'Products' },
      { id: 'photo-1620916566398-39f1143ab7be', by: 'mathildelangevin', title: 'Lotion on linen', album: 'Products' },
      { id: 'photo-1615900119312-2acd3a71f3aa', by: 'seylhin', title: 'Tube packaging', album: 'Products' },
    ],
    about: {
      text: 'Good photos sell food before the first bite. I style and shoot menus for restaurants and cloud kitchens, and clean, consistent product photos for brands selling on their website, Amazon and Swiggy.',
      stats: [{ v: '120+', l: 'restaurants' }, { v: '6,000+', l: 'product photos' }, { v: '48 h', l: 'delivery' }],
      photo: 5,
    },
    packages: [
      { name: 'Menu shoot', price: '₹18,000', note: 'Up to 20 dishes', items: ['Food styling included', 'Swiggy & Zomato sizes', 'Shot at your kitchen'], popular: true },
      { name: 'E-commerce', price: '₹350', note: 'Per product', items: ['White background', '3 angles per product', 'Amazon / Flipkart ready'] },
      { name: 'Brand campaign', price: 'From ₹55,000', note: 'Full day', items: ['Concept and props', 'Lifestyle setups', 'Social media cut-downs'] },
    ],
    reviews: [
      { text: 'Orders went up 30% the month we switched to Farah\'s menu photos.', name: 'Biryani Bros, cloud kitchen' },
      { text: 'Consistent, fast and our product pages finally look premium.', name: 'Earthy Skin Co.' },
    ],
    enquiry: { button: 'Get a quote', dateLabel: 'Shoot date (optional)' },
  },
];

export const getModel = (slug: string) => MODELS.find(m => m.slug === slug);
