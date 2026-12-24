export interface LearningItem {
  id: string;
  en: string;
  ta: string;
  emoji: string;
  group?: string;
  soundText?: string;
  colorHex?: string;
  image?: string;
  isPremium?: boolean;
}

export const PRAISE_MESSAGES = {
  en: ['Excellent!', 'Super!', 'Well Done!', 'Amazing Job!', 'You Did It!'],
  ta: ['அருமை!', 'மிகவும் நன்று!', 'சூப்பர்!', 'அபாரம்!', 'நல்ல முயற்சி!'],
};

export function getRandomPraise(lang: 'en' | 'ta' | 'both' = 'both'): string {
  const en = PRAISE_MESSAGES.en[Math.floor(Math.random() * PRAISE_MESSAGES.en.length)];
  const ta = PRAISE_MESSAGES.ta[Math.floor(Math.random() * PRAISE_MESSAGES.ta.length)];
  if (lang === 'en') return en;
  if (lang === 'ta') return ta;
  return `${en} ${ta}`;
}

export const ANIMAL_GROUPS = [
  { id: 'all', en: 'All', ta: 'அனைத்தும்' },
  { id: 'domestic', en: 'Domestic', ta: 'வீட்டு விலங்குகள்' },
  { id: 'wild', en: 'Wild', ta: 'காட்டு விலங்குகள்' },
  { id: 'birds', en: 'Birds', ta: 'பறவைகள்' },
  { id: 'sea', en: 'Sea Animals', ta: 'கடல் வாழ்' },
  { id: 'insects', en: 'Insects', ta: 'பூச்சிகள்' },
] as const;

export const ANIMALS_DATA: LearningItem[] = [
  { id: 'dog', en: 'Dog', ta: 'நாய்', emoji: '🐶', group: 'domestic', soundText: 'Bow wow!', image: '/images/cat-animals.jpg' },
  { id: 'cat', en: 'Cat', ta: 'பூனை', emoji: '🐱', group: 'domestic', soundText: 'Meow meow!', image: '/images/cat-animals.jpg' },
  { id: 'cow', en: 'Cow', ta: 'பசு', emoji: '🐮', group: 'domestic', soundText: 'Moo!', image: '/images/cat-animals.jpg' },
  { id: 'rabbit', en: 'Rabbit', ta: 'முயல்', emoji: '🐰', group: 'domestic', soundText: 'Hop hop!' },
  { id: 'lion', en: 'Lion', ta: 'சிங்கம்', emoji: '🦁', group: 'wild', soundText: 'Roar!', image: '/images/story-lion-mouse.jpg' },
  { id: 'elephant', en: 'Elephant', ta: 'யானை', emoji: '🐘', group: 'wild', soundText: 'Pawoo!', image: '/images/cat-animals.jpg' },
  { id: 'monkey', en: 'Monkey', ta: 'குரங்கு', emoji: '🐵', group: 'wild', soundText: 'Ooh ooh aah aah!' },
  { id: 'tiger', en: 'Tiger', ta: 'புலி', emoji: '🐯', group: 'wild', soundText: 'Grrr!', isPremium: true },
  { id: 'parrot', en: 'Parrot', ta: 'கிளி', emoji: '🦜', group: 'birds', soundText: 'Squawk!', image: '/images/cat-birds.jpg' },
  { id: 'crow', en: 'Crow', ta: 'காகம்', emoji: '🐦‍⬛', group: 'birds', soundText: 'Caw caw!', image: '/images/story-clever-crow.jpg' },
  { id: 'duck', en: 'Duck', ta: 'வாத்து', emoji: '🦆', group: 'birds', soundText: 'Quack quack!', image: '/images/cat-birds.jpg' },
  { id: 'peacock', en: 'Peacock', ta: 'மயில்', emoji: '🦚', group: 'birds', soundText: 'Mayil!', image: '/images/cat-birds.jpg', isPremium: true },
  { id: 'fish', en: 'Fish', ta: 'மீன்', emoji: '🐠', group: 'sea', soundText: 'Splash splash!' },
  { id: 'dolphin', en: 'Dolphin', ta: 'டால்பின்', emoji: '🐬', group: 'sea', soundText: 'Click click!' },
  { id: 'turtle', en: 'Turtle', ta: 'ஆமை', emoji: '🐢', group: 'sea', soundText: 'Slow and steady!', image: '/images/story-tortoise-hare.jpg' },
  { id: 'butterfly', en: 'Butterfly', ta: 'பட்டாம்பூச்சி', emoji: '🦋', group: 'insects', soundText: 'Flutter flutter!' },
  { id: 'bee', en: 'Honeybee', ta: 'தேனீ', emoji: '🐝', group: 'insects', soundText: 'Buzz buzz!' },
  { id: 'ladybug', en: 'Ladybug', ta: 'வண்டு', emoji: '🐞', group: 'insects', soundText: 'Tiny wing!' },
];

export const COLORS_DATA: LearningItem[] = [
  { id: 'red', en: 'Red', ta: 'சிவப்பு', emoji: '🍎', colorHex: '#EF4444' },
  { id: 'blue', en: 'Blue', ta: 'நீலம்', emoji: '🫐', colorHex: '#3B82F6' },
  { id: 'yellow', en: 'Yellow', ta: 'மஞ்சள்', emoji: '🌻', colorHex: '#FACC15' },
  { id: 'green', en: 'Green', ta: 'பச்சை', emoji: '🍃', colorHex: '#22C55E' },
  { id: 'orange', en: 'Orange', ta: 'ஆரஞ்சு', emoji: '🍊', colorHex: '#F97316' },
  { id: 'purple', en: 'Purple', ta: 'ஊதா', emoji: '🍇', colorHex: '#A855F7' },
  { id: 'pink', en: 'Pink', ta: 'இளஞ்சிவப்பு', emoji: '🌸', colorHex: '#EC4899' },
  { id: 'brown', en: 'Brown', ta: 'பழுப்பு', emoji: '🐻', colorHex: '#92400E' },
];

export const SHAPES_DATA: LearningItem[] = [
  { id: 'circle', en: 'Circle', ta: 'வட்டம்', emoji: '⭕', colorHex: '#38BDF8' },
  { id: 'square', en: 'Square', ta: 'சதுரம்', emoji: '🟧', colorHex: '#FB923C' },
  { id: 'triangle', en: 'Triangle', ta: 'முக்கோணம்', emoji: '🔺', colorHex: '#F43F5E' },
  { id: 'rectangle', en: 'Rectangle', ta: 'செவ்வகம்', emoji: '🟩', colorHex: '#10B981' },
  { id: 'star', en: 'Star', ta: 'நட்சத்திரம்', emoji: '⭐', colorHex: '#EAB308' },
  { id: 'heart', en: 'Heart', ta: 'இதயம்', emoji: '❤️', colorHex: '#EC4899' },
];

export const FRUITS_VEGETABLES_DATA: LearningItem[] = [
  { id: 'apple', en: 'Apple', ta: 'ஆப்பிள்', emoji: '🍎', group: 'fruits', image: '/images/cat-fruits.jpg' },
  { id: 'banana', en: 'Banana', ta: 'வாழைப்பழம்', emoji: '🍌', group: 'fruits', image: '/images/cat-fruits.jpg' },
  { id: 'mango', en: 'Mango', ta: 'மாம்பழம்', emoji: '🥭', group: 'fruits', image: '/images/cat-fruits.jpg' },
  { id: 'orange_fruit', en: 'Orange', ta: 'ஆரஞ்சு', emoji: '🍊', group: 'fruits', image: '/images/cat-fruits.jpg' },
  { id: 'grapes', en: 'Grapes', ta: 'திராட்சை', emoji: '🍇', group: 'fruits', image: '/images/cat-fruits.jpg' },
  { id: 'watermelon', en: 'Watermelon', ta: 'தர்பூசணி', emoji: '🍉', group: 'fruits', image: '/images/cat-fruits.jpg' },
  { id: 'carrot', en: 'Carrot', ta: 'கேரட்', emoji: '🥕', group: 'vegetables', image: '/images/cat-vegetables.jpg' },
  { id: 'tomato', en: 'Tomato', ta: 'தக்காளி', emoji: '🍅', group: 'vegetables', image: '/images/cat-vegetables.jpg' },
  { id: 'brinjal', en: 'Brinjal', ta: 'கத்திரிக்காய்', emoji: '🍆', group: 'vegetables', image: '/images/cat-vegetables.jpg' },
  { id: 'potato', en: 'Potato', ta: 'உருளைக்கிழங்கு', emoji: '🥔', group: 'vegetables', image: '/images/cat-vegetables.jpg' },
  { id: 'corn', en: 'Corn', ta: 'சோளம்', emoji: '🌽', group: 'vegetables', image: '/images/cat-vegetables.jpg' },
  { id: 'broccoli', en: 'Broccoli', ta: 'பச்சைக்கோசு', emoji: '🥦', group: 'vegetables', image: '/images/cat-vegetables.jpg' },
];

export const NUMBERS_DATA = Array.from({ length: 20 }, (_, i) => {
  const value = i + 1;
  const tamilNames = [
    'ஒன்று', 'இரண்டு', 'மூன்று', 'நான்கு', 'ஐந்து',
    'ஆறு', 'ஏழு', 'எட்டு', 'ஒன்பது', 'பத்து',
    'பதினொன்று', 'பன்னிரண்டு', 'பதின்மூன்று', 'பதினான்கு', 'பதினைந்து',
    'பதினாறு', 'பதினேழு', 'பதினெட்டு', 'பத்தொன்பது', 'இருபது',
  ];
  const enNames = [
    'One', 'Two', 'Three', 'Four', 'Five',
    'Six', 'Seven', 'Eight', 'Nine', 'Ten',
    'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen',
    'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty',
  ];
  const emojis = ['🍎', '⭐', '🌸', '🎈', '🍓'];
  return {
    value,
    en: enNames[i],
    ta: tamilNames[i],
    emoji: emojis[i % emojis.length],
  };
});

export const TAMIL_VOWELS = [
  { letter: 'அ', wordTa: 'அம்மா', wordEn: 'Mother', emoji: '👩' },
  { letter: 'ஆ', wordTa: 'ஆப்பிள்', wordEn: 'Apple', emoji: '🍎' },
  { letter: 'இ', wordTa: 'இலை', wordEn: 'Leaf', emoji: '🍃' },
  { letter: 'ஈ', wordTa: 'ஈட்டி', wordEn: 'Spear', emoji: '🪶' },
  { letter: 'உ', wordTa: 'உலகம்', wordEn: 'World', emoji: '🌍' },
  { letter: 'ஊ', wordTa: 'ஊஞ்சல்', wordEn: 'Swing', emoji: '🎪' },
  { letter: 'எ', wordTa: 'எலி', wordEn: 'Mouse', emoji: '🐭' },
  { letter: 'ஏ', wordTa: 'ஏணி', wordEn: 'Ladder', emoji: '🪜' },
  { letter: 'ஐ', wordTa: 'ஐந்து', wordEn: 'Five', emoji: '🖐️' },
  { letter: 'ஒ', wordTa: 'ஒட்டகம்', wordEn: 'Camel', emoji: '🐪' },
  { letter: 'ஓ', wordTa: 'ஓடம்', wordEn: 'Boat', emoji: '⛵' },
  { letter: 'ஔ', wordTa: 'ஔவையார்', wordEn: 'Avvaiyar', emoji: '📜' },
];

export const ENGLISH_LETTERS = [
  { letter: 'A', word: 'Apple', ta: 'ஆப்பிள்', emoji: '🍎' },
  { letter: 'B', word: 'Ball', ta: 'பந்து', emoji: '⚽' },
  { letter: 'C', word: 'Cat', ta: 'பூனை', emoji: '🐱' },
  { letter: 'D', word: 'Dog', ta: 'நாய்', emoji: '🐶' },
  { letter: 'E', word: 'Elephant', ta: 'யானை', emoji: '🐘' },
  { letter: 'F', word: 'Fish', ta: 'மீன்', emoji: '🐠' },
  { letter: 'G', word: 'Grapes', ta: 'திராட்சை', emoji: '🍇' },
  { letter: 'H', word: 'House', ta: 'வீடு', emoji: '🏠' },
  { letter: 'I', word: 'Ice Cream', ta: 'ஐஸ்கிரீம்', emoji: '🍦' },
  { letter: 'J', word: 'Juice', ta: 'பழச்சாறு', emoji: '🧃' },
  { letter: 'K', word: 'Kite', ta: 'பட்டம்', emoji: '🪁' },
  { letter: 'L', word: 'Lion', ta: 'சிங்கம்', emoji: '🦁' },
  { letter: 'M', word: 'Mango', ta: 'மாம்பழம்', emoji: '🥭' },
  { letter: 'N', word: 'Nest', ta: 'கூடு', emoji: '🪺' },
  { letter: 'O', word: 'Orange', ta: 'ஆரஞ்சு', emoji: '🍊' },
  { letter: 'P', word: 'Parrot', ta: 'கிளி', emoji: '🦜' },
  { letter: 'Q', word: 'Queen', ta: 'ராணி', emoji: '👑' },
  { letter: 'R', word: 'Rabbit', ta: 'முயல்', emoji: '🐰' },
  { letter: 'S', word: 'Sun', ta: 'சூரியன்', emoji: '☀️' },
  { letter: 'T', word: 'Tiger', ta: 'புலி', emoji: '🐯' },
  { letter: 'U', word: 'Umbrella', ta: 'குடை', emoji: '☂️' },
  { letter: 'V', word: 'Van', ta: 'வேன்', emoji: '🚐' },
  { letter: 'W', word: 'Watermelon', ta: 'தர்பூசணி', emoji: '🍉' },
  { letter: 'X', word: 'Xylophone', ta: 'சைலோபோன்', emoji: '🎵' },
  { letter: 'Y', word: 'Yacht', ta: 'படகு', emoji: '⛵' },
  { letter: 'Z', word: 'Zebra', ta: 'வரிக்குதிரை', emoji: '🦓' },
];
