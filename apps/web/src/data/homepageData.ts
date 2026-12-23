export type DisplayLanguage = 'both' | 'en' | 'ta';

export interface LearningCategory {
  id: string;
  en: string;
  ta: string;
  descriptionEn: string;
  descriptionTa: string;
  href: string;
  image?: string;
  icon: string;
  bgClass: string;
  accentClass: string;
}

export interface StoryPreview {
  id: string;
  en: string;
  ta: string;
  summaryEn: string;
  summaryTa: string;
  ageGroup: string;
  image: string;
  href: string;
  badgeColor: string;
}

export interface SongPreview {
  id: string;
  language: 'ta' | 'en';
  en: string;
  ta: string;
  duration: string;
  image: string;
  href: string;
}

export interface GamePreview {
  id: string;
  en: string;
  ta: string;
  descriptionEn: string;
  descriptionTa: string;
  icon: string;
  bgClass: string;
  href: string;
}

export interface DailyLearningItem {
  id: string;
  labelEn: string;
  labelTa: string;
  valueEn: string;
  valueTa: string;
  icon: string;
  image?: string;
  bgClass: string;
  href: string;
}

export const LEARNING_CATEGORIES: LearningCategory[] = [
  {
    id: 'tamil-letters',
    en: 'Tamil Letters',
    ta: 'தமிழ் எழுத்துக்கள்',
    descriptionEn: 'Learn Uyir & Mei letters with clear sounds.',
    descriptionTa: 'உயிர் மற்றும் மெய் எழுத்துக்களை எளிதாகக் கற்கலாம்.',
    href: '/learn/tamil',
    icon: 'அ',
    bgClass: 'bg-pastelPeach',
    accentClass: 'text-orange-700',
  },
  {
    id: 'english-alphabet',
    en: 'English Alphabet',
    ta: 'ஆங்கில எழுத்துக்கள்',
    descriptionEn: 'Explore A to Z phonics and simple words.',
    descriptionTa: 'A முதல் Z வரை ஒலியியலுடன் சொற்களைப் பழகலாம்.',
    href: '/learn/english',
    icon: 'Aa',
    bgClass: 'bg-pastelSky',
    accentClass: 'text-sky-700',
  },
  {
    id: 'numbers',
    en: 'Numbers',
    ta: 'எண்கள்',
    descriptionEn: 'Count from 1 to 10 with playful pictures.',
    descriptionTa: '1 முதல் 10 வரை படங்களுடன் எண்ணிப் பழகலாம்.',
    href: '/vocabulary',
    icon: '123',
    bgClass: 'bg-amber-50',
    accentClass: 'text-amber-700',
  },
  {
    id: 'colours',
    en: 'Colours',
    ta: 'நிறங்கள்',
    descriptionEn: 'Discover bright everyday colours around us.',
    descriptionTa: 'நம்மைச் சுற்றியுள்ள அழகிய நிறங்களை அறிக.',
    href: '/vocabulary',
    image: '/images/cat-shapes-colors.jpg',
    icon: '🎨',
    bgClass: 'bg-rose-50',
    accentClass: 'text-rose-700',
  },
  {
    id: 'shapes',
    en: 'Shapes',
    ta: 'வடிவங்கள்',
    descriptionEn: 'Spot circles, squares, triangles, and stars.',
    descriptionTa: 'வட்டம், சதுரம், முக்கோணம், நட்சத்திரம் கற்கலாம்.',
    href: '/vocabulary',
    image: '/images/cat-shapes-colors.jpg',
    icon: '🔺',
    bgClass: 'bg-pastelLavender',
    accentClass: 'text-purple-700',
  },
  {
    id: 'animals',
    en: 'Animals',
    ta: 'விலங்குகள்',
    descriptionEn: 'Meet friendly wild and farm animals.',
    descriptionTa: 'காட்டு மற்றும் வீட்டு விலங்குகளை அறிந்துகொள்ளலாம்.',
    href: '/vocabulary',
    image: '/images/cat-animals.jpg',
    icon: '🐘',
    bgClass: 'bg-pastelMint',
    accentClass: 'text-emerald-700',
  },
  {
    id: 'birds',
    en: 'Birds',
    ta: 'பறவைகள்',
    descriptionEn: 'See colourful birds from gardens and skies.',
    descriptionTa: 'வண்ணமயமான பறவைகளைப் படங்களுடன் காணலாம்.',
    href: '/vocabulary',
    image: '/images/cat-birds.jpg',
    icon: '🦚',
    bgClass: 'bg-pastelSky',
    accentClass: 'text-teal-700',
  },
  {
    id: 'fruits',
    en: 'Fruits',
    ta: 'பழங்கள்',
    descriptionEn: 'Learn names of sweet and healthy fruits.',
    descriptionTa: 'சுவையான மற்றும் சத்தான பழங்களின் பெயர்கள்.',
    href: '/vocabulary',
    image: '/images/cat-fruits.jpg',
    icon: '🍎',
    bgClass: 'bg-pastelPeach',
    accentClass: 'text-orange-700',
  },
  {
    id: 'vegetables',
    en: 'Vegetables',
    ta: 'காய்கறிகள்',
    descriptionEn: 'Recognise fresh vegetables from the kitchen.',
    descriptionTa: 'சமையலறையில் உள்ள புதிய காய்கறிகளை அறிக.',
    href: '/vocabulary',
    image: '/images/cat-vegetables.jpg',
    icon: '🥕',
    bgClass: 'bg-pastelMint',
    accentClass: 'text-green-700',
  },
  {
    id: 'body-parts',
    en: 'Body Parts',
    ta: 'உடல் உறுப்புகள்',
    descriptionEn: 'Point and learn eyes, ears, hands, and more.',
    descriptionTa: 'கண், காது, கை போன்ற உடல் உறுப்புகளைப் பழகலாம்.',
    href: '/vocabulary',
    icon: '😊',
    bgClass: 'bg-amber-50',
    accentClass: 'text-amber-700',
  },
  {
    id: 'vehicles',
    en: 'Vehicles',
    ta: 'வாகனங்கள்',
    descriptionEn: 'Explore buses, trains, cars, and fire trucks.',
    descriptionTa: 'பேருந்து, ரயில், கார் போன்ற வாகனங்களை அறிக.',
    href: '/vocabulary',
    image: '/images/cat-vehicles.jpg',
    icon: '🚂',
    bgClass: 'bg-pastelSky',
    accentClass: 'text-blue-700',
  },
  {
    id: 'everyday-objects',
    en: 'Everyday Objects',
    ta: 'அன்றாடப் பொருட்கள்',
    descriptionEn: 'Simple words for things we use every day.',
    descriptionTa: 'தினமும் நாம் பயன்படுத்தும் பொருட்களின் பெயர்கள்.',
    href: '/vocabulary',
    icon: '🧸',
    bgClass: 'bg-pastelLavender',
    accentClass: 'text-indigo-700',
  },
];

export const STORY_PREVIEWS: StoryPreview[] = [
  {
    id: 'lion-and-mouse',
    en: 'The Lion and the Mouse',
    ta: 'சிங்கமும் எலியும்',
    summaryEn: 'A kind little mouse helps a mighty lion when he needs a friend.',
    summaryTa: 'ஒரு சின்ன எலி தனது அன்பால் பெரிய சிங்கத்திற்கு உதவுகிறது.',
    ageGroup: 'Ages 2–5',
    image: '/images/story-lion-mouse.jpg',
    href: '/stories/lion-and-mouse',
    badgeColor: 'bg-amber-100 text-amber-800',
  },
  {
    id: 'clever-crow',
    en: 'The Clever Crow',
    ta: 'புத்திசாலி காகம்',
    summaryEn: 'A thirsty crow uses pebbles and patience to reach cool water.',
    summaryTa: 'தாகமாக இருந்த காகம் கற்களைப் போட்டுத் தண்ணீர் குடிக்கிறது.',
    ageGroup: 'Ages 2–5',
    image: '/images/story-clever-crow.jpg',
    href: '/stories/clever-crow',
    badgeColor: 'bg-sky-100 text-sky-800',
  },
  {
    id: 'tortoise-and-hare',
    en: 'The Tortoise and the Hare',
    ta: 'ஆமையும் முயலும்',
    summaryEn: 'Slow and steady wins the friendly garden race.',
    summaryTa: 'பொறுமையும் முயற்சியும் எப்போதும் வெற்றி தரும்.',
    ageGroup: 'Ages 2–5',
    image: '/images/story-tortoise-hare.jpg',
    href: '/stories/tortoise-and-hare',
    badgeColor: 'bg-emerald-100 text-emerald-800',
  },
  {
    id: 'kind-elephant',
    en: 'Kutty Shares a Mango',
    ta: 'குட்டியின் மாம்பழம்',
    summaryEn: 'Baby elephant Kutty shares a sweet mango with jungle friends.',
    summaryTa: 'குட்டி யானை தனது மாம்பழத்தை நண்பர்களுடன் பகிர்ந்து உண்கிறது.',
    ageGroup: 'Ages 2–4',
    image: '/images/hero-banner.jpg',
    href: '/stories',
    badgeColor: 'bg-orange-100 text-orange-800',
  },
  {
    id: 'peacock-dance',
    en: 'The Happy Peacock',
    ta: 'மகிழ்ச்சியான மயில்',
    summaryEn: 'A colourful peacock welcomes the soft morning rain with joy.',
    summaryTa: 'அழகிய மயில் காலை மழையை வரவேற்று நடனமாடுகிறது.',
    ageGroup: 'Ages 2–4',
    image: '/images/cat-birds.jpg',
    href: '/stories',
    badgeColor: 'bg-purple-100 text-purple-800',
  },
  {
    id: 'garden-picnic',
    en: 'The Colourful Fruit Basket',
    ta: 'வண்ணப் பழக்கூடை',
    summaryEn: 'Friends count red apples, yellow bananas, and green grapes together.',
    summaryTa: 'நண்பர்கள் சேர்ந்து பழங்களின் நிறங்களையும் எண்ணிக்கையையும் அறிகிறார்கள்.',
    ageGroup: 'Ages 2–5',
    image: '/images/cat-fruits.jpg',
    href: '/stories',
    badgeColor: 'bg-rose-100 text-rose-800',
  },
];

export const SONG_PREVIEWS: SongPreview[] = [
  {
    id: 'nilaa-nilaa',
    language: 'ta',
    en: 'Moon Come Running',
    ta: 'நிலா நிலா ஓடி வா',
    duration: '1:45',
    image: '/images/songs-preview.jpg',
    href: '/songs',
  },
  {
    id: 'amma-inge-vaa',
    language: 'ta',
    en: 'Come Here Mom',
    ta: 'அம்மா இங்கே வா வா',
    duration: '2:05',
    image: '/images/hero-banner.jpg',
    href: '/songs',
  },
  {
    id: 'kaakai-siraginile',
    language: 'ta',
    en: 'Little Crow Rhyme',
    ta: 'காகம் பாட்டு',
    duration: '1:30',
    image: '/images/story-clever-crow.jpg',
    href: '/songs',
  },
  {
    id: 'twinkle-star',
    language: 'en',
    en: 'Twinkle Twinkle Little Star',
    ta: 'மின்னும் நட்சத்திரம்',
    duration: '2:10',
    image: '/images/songs-preview.jpg',
    href: '/songs',
  },
  {
    id: 'abc-song',
    language: 'en',
    en: 'Happy ABC Sing-Along',
    ta: 'ABC பாடல்',
    duration: '1:55',
    image: '/images/games-preview.jpg',
    href: '/songs',
  },
  {
    id: 'wheels-on-bus',
    language: 'en',
    en: 'Wheels on the Bus',
    ta: 'பேருந்து சக்கரங்கள்',
    duration: '2:20',
    image: '/images/cat-vehicles.jpg',
    href: '/songs',
  },
];

export const GAME_PREVIEWS: GamePreview[] = [
  {
    id: 'match-alphabet',
    en: 'Match the Alphabet',
    ta: 'எழுத்துப் பொருத்தம்',
    descriptionEn: 'Pair uppercase letters with fun pictures.',
    descriptionTa: 'எழுத்துக்களைச் சரியான படங்களுடன் பொருத்தலாம்.',
    icon: '🔤',
    bgClass: 'bg-pastelSky',
    href: '/games',
  },
  {
    id: 'identify-animal',
    en: 'Identify the Animal',
    ta: 'விலங்கைக் கண்டுபிடி',
    descriptionEn: 'Look at the photo and tap the right animal.',
    descriptionTa: 'படத்தைப் பார்த்துச் சரியான விலங்கைத் தேர்வு செய்க.',
    icon: '🦁',
    bgClass: 'bg-pastelMint',
    href: '/games',
  },
  {
    id: 'count-objects',
    en: 'Count the Objects',
    ta: 'பொருட்களை எண்ணு',
    descriptionEn: 'Count fruits and toys from one to ten.',
    descriptionTa: 'பழங்களையும் பொம்மைகளையும் எண்ணி மகிழலாம்.',
    icon: '🔢',
    bgClass: 'bg-amber-50',
    href: '/games',
  },
  {
    id: 'match-colours',
    en: 'Match the Colours',
    ta: 'நிறங்களைப் பொருத்து',
    descriptionEn: 'Find bright objects with the same colour.',
    descriptionTa: 'ஒரே நிறமுடைய பொருட்களைச் சேர்த்துப் பொருத்துக.',
    icon: '🌈',
    bgClass: 'bg-rose-50',
    href: '/games',
  },
  {
    id: 'find-shape',
    en: 'Find the Shape',
    ta: 'வடிவத்தைக் கண்டுபிடி',
    descriptionEn: 'Pick circles, squares, and triangles quickly.',
    descriptionTa: 'வட்டம், சதுரம், முக்கோணத்தைத் தேர்ந்தெடுக்கலாம்.',
    icon: '⭐',
    bgClass: 'bg-pastelLavender',
    href: '/games',
  },
  {
    id: 'tamil-letter-matching',
    en: 'Tamil Letter Matching',
    ta: 'தமிழ் எழுத்து விளையாட்டு',
    descriptionEn: 'Match உயிர் எழுத்துக்கள் with familiar words.',
    descriptionTa: 'உயிர் எழுத்துக்களைச் சொற்களுடன் பொருத்திப் பழகுக.',
    icon: 'அ',
    bgClass: 'bg-pastelPeach',
    href: '/games',
  },
];

export const DAILY_LEARNING_ITEMS: DailyLearningItem[] = [
  {
    id: 'daily-tamil',
    labelEn: "Today's Tamil Letter",
    labelTa: 'இன்றைய தமிழ் எழுத்து',
    valueEn: 'A — Amma (Mother)',
    valueTa: 'அ — அம்மா',
    icon: 'அ',
    bgClass: 'bg-pastelPeach',
    href: '/learn/tamil',
  },
  {
    id: 'daily-english',
    labelEn: "Today's English Letter",
    labelTa: 'இன்றைய ஆங்கில எழுத்து',
    valueEn: 'A — Apple',
    valueTa: 'A — ஆப்பிள்',
    icon: 'A',
    bgClass: 'bg-pastelSky',
    href: '/learn/english',
  },
  {
    id: 'daily-number',
    labelEn: "Today's Number",
    labelTa: 'இன்றைய எண்',
    valueEn: '3 — Three',
    valueTa: '3 — மூன்று',
    icon: '3',
    bgClass: 'bg-amber-50',
    href: '/vocabulary',
  },
  {
    id: 'daily-animal',
    labelEn: "Today's Animal",
    labelTa: 'இன்றைய விலங்கு',
    valueEn: 'Elephant',
    valueTa: 'யானை',
    icon: '🐘',
    image: '/images/cat-animals.jpg',
    bgClass: 'bg-pastelMint',
    href: '/vocabulary',
  },
  {
    id: 'daily-colour',
    labelEn: "Today's Colour",
    labelTa: 'இன்றைய நிறம்',
    valueEn: 'Yellow',
    valueTa: 'மஞ்சள்',
    icon: '🌻',
    bgClass: 'bg-yellow-50',
    href: '/vocabulary',
  },
];

export const PARENT_BENEFITS = [
  {
    icon: '🌱',
    en: 'Early Childhood Learning',
    ta: 'ஆரம்பக் கல்வி வளர்ச்சி',
    descEn: 'Simple, structured activities designed for ages 2–5 at a comfortable pace.',
    descTa: '2–5 வயது குழந்தைகளுக்காக எளிமையான முறையில் வடிவமைக்கப்பட்ட பயிற்சிகள்.',
  },
  {
    icon: '🗣️',
    en: 'Tamil & English Equally',
    ta: 'தமிழும் ஆங்கிலமும் சமமாக',
    descEn: 'Every section presents clear Tamil and English labels side by side.',
    descTa: 'ஒவ்வொரு பகுதியும் தமிழ் மற்றும் ஆங்கில சொற்களைத் தெளிவாக வழங்குகிறது.',
  },
  {
    icon: '🖼️',
    en: 'Visual Learning',
    ta: 'படங்கள் வழி கற்றல்',
    descEn: 'Real photographs paired with friendly illustrations for easy recognition.',
    descTa: 'உண்மையான புகைப்படங்களும் அழகிய ஓவியங்களும் கற்றலை எளிதாக்குகின்றன.',
  },
  {
    icon: '🛡️',
    en: 'Safe Environment',
    ta: 'பாதுகாப்பான சூழல்',
    descEn: 'Ad-free, calm pastel interface focused on child-friendly content.',
    descTa: 'விளம்பரங்கள் இல்லாத, அமைதியான மற்றும் பாதுகாப்பான கற்றல் தளம்.',
  },
  {
    icon: '🎈',
    en: 'Play-Based Education',
    ta: 'விளையாட்டு வழி கல்வி',
    descEn: 'Short stories, rhymes, and matching games keep curiosity joyful.',
    descTa: 'சிறு கதைகள், பாடல்கள் மற்றும் விளையாட்டுகள் ஆர்வத்தைத் தூண்டுகின்றன.',
  },
];
