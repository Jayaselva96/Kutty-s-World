export interface StoryPageRecord {
  pageNumber: number;
  textEn: string;
  textTa: string;
  emoji?: string;
  image?: string;
}

export interface StoryRecord {
  slug: string;
  titleEn: string;
  titleTa: string;
  summaryEn: string;
  summaryTa: string;
  moralEn?: string;
  moralTa?: string;
  icon?: string;
  image?: string;
  audioUrl?: string;
  pages: StoryPageRecord[];
  ageLevel: 1 | 2 | 3;
  isPremium: boolean;
  status?: 'published' | 'draft';
}

export interface SongRecord {
  slug: string;
  titleEn: string;
  titleTa: string;
  language: 'ta' | 'en' | 'both';
  durationSec: number;
  icon?: string;
  image?: string;
  audioUrl?: string;
  videoUrl?: string;
  lyricsEn: string[];
  lyricsTa: string[];
  isPremium: boolean;
  status?: 'published' | 'draft';
}

export interface CmsLearningItemRecord {
  slug: string;
  category: 'animals' | 'colors' | 'shapes' | 'numbers' | 'letters' | 'fruits_vegetables';
  group?: string;
  en: string;
  ta: string;
  emoji: string;
  soundText?: string;
  colorHex?: string;
  image?: string;
  audioUrl?: string;
  ageLevel: 1 | 2 | 3;
  isPremium: boolean;
  status?: 'published' | 'draft';
}

export const DEFAULT_STORIES: StoryRecord[] = [
  {
    slug: 'clever-crow',
    titleEn: 'The Clever Crow',
    titleTa: 'புத்திசாலி காகம்',
    summaryEn: 'A thirsty crow uses pebbles to raise water in a pot.',
    summaryTa: 'தாகமாக இருந்த காகம் கற்களைப் போட்டு தண்ணீர் குடித்த கதை.',
    moralEn: 'With calm thinking and patience, we can solve any problem.',
    moralTa: 'பொறுமையும் சிந்தனையும் இருந்தால் எந்தச் சிக்கலையும் தீர்க்கலாம்.',
    icon: '🐦‍⬛',
    image: '/images/story-clever-crow.jpg',
    ageLevel: 1,
    isPremium: false,
    status: 'published',
    pages: [
      {
        pageNumber: 1,
        emoji: '☀️',
        textEn: 'One warm summer day, a little crow felt very thirsty and flew around searching for water.',
        textTa: 'ஒரு வெயில் நாளில், ஒரு சின்ன காகம் மிகவும் தாகத்துடன் தண்ணீர் தேடிப் பறந்தது.',
      },
      {
        pageNumber: 2,
        emoji: '🏺',
        textEn: 'Soon, the crow spotted a clay pot under a shady tree, with just a little water at the bottom.',
        textTa: 'மரத்தடியில் ஒரு மண் பானையைக் கண்டது; அதன் அடியில் கொஞ்சம் தண்ணீர் மட்டுமே இருந்தது.',
      },
      {
        pageNumber: 3,
        emoji: '🪨',
        textEn: 'The clever crow picked up smooth little pebbles one by one and dropped them gently into the pot.',
        textTa: 'புத்திசாலி காகம் சிறு கற்களை ஒவ்வொன்றாகப் பொறுக்கிப் பானைக்குள் போட்டது.',
      },
      {
        pageNumber: 4,
        emoji: '💧',
        textEn: 'Slowly, the cool water rose up! The happy crow drank well and flew home singing.',
        textTa: 'மெல்ல மெல்ல தண்ணீர் மேலே வந்தது! காகம் மகிழ்ச்சியாகத் தண்ணீர் குடித்துப் பறந்து சென்றது.',
      },
    ],
  },
  {
    slug: 'lion-and-mouse',
    titleEn: 'The Lion and the Mouse',
    titleTa: 'சிங்கமும் எலியும்',
    summaryEn: 'A tiny mouse helps a mighty lion when he needs a friend.',
    summaryTa: 'ஒரு சின்ன எலி தனது அன்பால் பெரிய சிங்கத்திற்கு உதவுகிறது.',
    moralEn: 'Kindness always comes back — even small friends can be a big help.',
    moralTa: 'அன்பு எப்போதும் திரும்ப வரும் — சிறிய நண்பர்களும் பெரிய உதவி செய்ய முடியும்.',
    icon: '🦁',
    image: '/images/story-lion-mouse.jpg',
    ageLevel: 1,
    isPremium: false,
    status: 'published',
    pages: [
      {
        pageNumber: 1,
        emoji: '🦁',
        textEn: 'A mighty lion was sleeping peacefully under a big banyan tree in the forest.',
        textTa: 'காட்டில் உள்ள பெரிய ஆலமரத்தின் கீழ் ஒரு சிங்கம் அமைதியாகத் தூங்கிக் கொண்டிருந்தது.',
      },
      {
        pageNumber: 2,
        emoji: '🐭',
        textEn: 'A playful little mouse accidentally woke the lion up. The kind lion laughed and let the mouse go.',
        textTa: 'ஒரு சின்ன எலி விளையாடும்போது சிங்கம் விழித்தது. அன்பான சிங்கம் எலியை மன்னித்து விட்டது.',
      },
      {
        pageNumber: 3,
        emoji: '🕸️',
        textEn: 'Later, the lion got tangled in a hunter’s net and roared for help.',
        textTa: 'பிறகு ஒரு நாள் சிங்கம் வேடனின் வலையில் சிக்கி உதவிக்காகக் கர்ஜித்தது.',
      },
      {
        pageNumber: 4,
        emoji: '🤝',
        textEn: 'The little mouse ran quickly, chewed the ropes free, and they became best friends forever!',
        textTa: 'சின்ன எலி ஓடி வந்து வலையைக் கடித்து அறுத்தது. இருவரும் சிறந்த நண்பர்களானார்கள்!',
      },
    ],
  },
  {
    slug: 'tortoise-and-hare',
    titleEn: 'The Tortoise and the Hare',
    titleTa: 'ஆமையும் முயலும்',
    summaryEn: 'Slow and steady wins the friendly garden race.',
    summaryTa: 'பொறுமையும் முயற்சியும் எப்போதும் வெற்றி தரும்.',
    moralEn: 'Keep going steadily and never give up.',
    moralTa: 'விடாமுயற்சியுடன் தொடர்ந்து சென்றால் வெற்றி நிச்சயம்.',
    icon: '🐢',
    image: '/images/story-tortoise-hare.jpg',
    ageLevel: 2,
    isPremium: true,
    status: 'published',
    pages: [
      {
        pageNumber: 1,
        emoji: '🏁',
        textEn: 'A fast hare and a gentle tortoise decided to have a friendly race through the green garden.',
        textTa: 'வேகமான முயலும் அமைதியான ஆமையும் பச்சைத் தோட்டத்தில் ஓட்டப் பந்தயம் நடத்தின.',
      },
      {
        pageNumber: 2,
        emoji: '🐇',
        textEn: 'The hare zoomed ahead quickly and soon stopped under a mango tree to take a long nap.',
        textTa: 'முயல் வேகமாக ஓடிவிட்டு, மாமரத்தடியில் தூங்க ஆரம்பித்தது.',
      },
      {
        pageNumber: 3,
        emoji: '🐢',
        textEn: 'The tortoise kept walking step by step, smiling and never stopping along the way.',
        textTa: 'ஆமை ஒரு நிமிடமும் நிற்காமல் மெல்ல மெல்ல நடந்து கொண்டே இருந்தது.',
      },
      {
        pageNumber: 4,
        emoji: '🏆',
        textEn: 'When the hare woke up, the tortoise had already crossed the finish line! Everyone cheered.',
        textTa: 'முயல் விழித்தபோது ஆமை வெற்றிக் கோட்டைத் தாண்டியிருந்தது! அனைவரும் கைதட்டினர்.',
      },
    ],
  },
  {
    slug: 'kind-elephant',
    titleEn: 'Kutty Shares a Mango',
    titleTa: 'குட்டியின் மாம்பழம்',
    summaryEn: 'Baby elephant Kutty shares a sweet mango with jungle friends.',
    summaryTa: 'குட்டி யானை தனது மாம்பழத்தை நண்பர்களுடன் பகிர்ந்து உண்கிறது.',
    moralEn: 'Sharing makes every treat twice as sweet.',
    moralTa: 'பகிர்ந்து உண்பது மகிழ்ச்சியை இரட்டிப்பாக்கும்.',
    icon: '🐘',
    image: '/images/hero-banner.jpg',
    ageLevel: 1,
    isPremium: false,
    status: 'published',
    pages: [
      {
        pageNumber: 1,
        emoji: '🐘',
        textEn: 'One sunny morning, baby elephant Kutty found a big, golden ripe mango.',
        textTa: 'ஒரு காலைப் பொழுதில், குட்டி யானைக்கு ஒரு பெரிய மஞ்சள் மாம்பழம் கிடைத்தது.',
      },
      {
        pageNumber: 2,
        emoji: '🦜',
        textEn: 'A little parrot asked, "May I taste a bite?" Kutty smiled and shared a sweet slice.',
        textTa: 'சின்னக் கிளி கேட்டதும், குட்டி மகிழ்ச்சியாக ஒரு துண்டைப் பகிர்ந்தது.',
      },
      {
        pageNumber: 3,
        emoji: '🐰',
        textEn: 'A rabbit and a squirrel joined the picnic under the shade.',
        textTa: 'முயலும் அணிலும் மரத்தடியில் சேர்ந்து வந்தன.',
      },
      {
        pageNumber: 4,
        emoji: '💛',
        textEn: 'Together they laughed and enjoyed the sweetest mango ever!',
        textTa: 'நண்பர்கள் அனைவரும் சேர்ந்து சிரித்து மகிழ்ந்து மாம்பழத்தைச் சுவைத்தார்கள்!',
      },
    ],
  },
  {
    slug: 'peacock-dance',
    titleEn: 'The Happy Peacock',
    titleTa: 'மகிழ்ச்சியான மயில்',
    summaryEn: 'A colourful peacock welcomes the soft morning rain with joy.',
    summaryTa: 'அழகிய மயில் காலை மழையை வரவேற்று நடனமாடுகிறது.',
    moralEn: 'Notice the little wonders of nature around you.',
    moralTa: 'நம்மைச் சுற்றியுள்ள இயற்கையின் அழகை ரசித்து மகிழலாம்.',
    icon: '🦚',
    image: '/images/cat-birds.jpg',
    ageLevel: 1,
    isPremium: false,
    status: 'published',
    pages: [
      {
        pageNumber: 1,
        emoji: '🌧️',
        textEn: 'Cool clouds gathered softly over the garden and tiny raindrops began to fall.',
        textTa: 'தோட்டத்தின் மேல் குளிர் மேகங்கள் கூடி மெல்லிய மழைத்துளிகள் விழுந்தன.',
      },
      {
        pageNumber: 2,
        emoji: '🦚',
        textEn: 'A bright blue peacock opened its shimmering feathers like a rainbow fan.',
        textTa: 'அழகிய நீல மயில் தனது தோகையை வானவில் போல விரித்தது.',
      },
      {
        pageNumber: 3,
        emoji: '🎵',
        textEn: 'Tap, tap, dance! All the little birds chirped a happy rain song.',
        textTa: 'மயில் ஆட, சின்னப் பறவைகள் அனைத்தும் மகிழ்ச்சியாகப் பாட்டுப் பாடின.',
      },
      {
        pageNumber: 4,
        emoji: '🌈',
        textEn: 'When the sun peeked back out, a lovely rainbow smiled across the sky.',
        textTa: 'சூரியன் மீண்டும் எட்டிப் பார்த்ததும், வானில் அழகிய வானவில் தோன்றியது.',
      },
    ],
  },
  {
    slug: 'garden-picnic',
    titleEn: 'The Colourful Fruit Basket',
    titleTa: 'வண்ணப் பழக்கூடை',
    summaryEn: 'Friends count red apples, yellow bananas, and green grapes together.',
    summaryTa: 'நண்பர்கள் சேர்ந்து பழங்களின் நிறங்களையும் எண்ணிக்கையையும் அறிகிறார்கள்.',
    moralEn: 'Learning colours and numbers is fun with friends.',
    moralTa: 'நண்பர்களுடன் சேர்ந்து நிறங்களையும் எண்களையும் கற்பது மிகவும் இனிமை.',
    icon: '🧺',
    image: '/images/cat-fruits.jpg',
    ageLevel: 2,
    isPremium: false,
    status: 'published',
    pages: [
      {
        pageNumber: 1,
        emoji: '🍎',
        textEn: 'One, two, three bright red apples went into the picnic basket.',
        textTa: 'ஒன்று, இரண்டு, மூன்று சிவப்பு ஆப்பிள்கள் கூடைக்குள் சென்றன.',
      },
      {
        pageNumber: 2,
        emoji: '🍌',
        textEn: 'Next came yellow bananas, soft and sweet for everyone.',
        textTa: 'அடுத்ததாக இனிப்பான மஞ்சள் வாழைப்பழங்கள் வந்தன.',
      },
      {
        pageNumber: 3,
        emoji: '🍇',
        textEn: 'A bunch of shiny green and purple grapes sparkled in the sun.',
        textTa: 'பச்சை மற்றும் ஊதா திராட்சைகள் வெயிலில் மின்னின.',
      },
      {
        pageNumber: 4,
        emoji: '🧺',
        textEn: 'What a colourful basket! What is your favourite fruit today?',
        textTa: 'என்ன ஒரு வண்ணமயமான கூடை! இன்று உங்களுக்குப் பிடித்த பழம் எது?',
      },
    ],
  },
];

export const DEFAULT_SONGS: SongRecord[] = [
  {
    slug: 'nila-nila',
    titleEn: 'Nila Nila Odi Vaa',
    titleTa: 'நிலா நிலா ஓடி வா',
    language: 'ta',
    durationSec: 95,
    icon: '🌙',
    image: '/images/songs-preview.jpg',
    isPremium: false,
    status: 'published',
    lyricsTa: [
      'நிலா நிலா ஓடி வா',
      'நில்லாமல் ஓடி வா',
      'மலை மீது ஏறி வா',
      'மல்லிகைப் பூ கொண்டு வா',
    ],
    lyricsEn: [
      'Moon, oh moon, come running here',
      'Come quickly without stopping',
      'Climb gently over the hill',
      'Bring sweet jasmine flowers with you',
    ],
  },
  {
    slug: 'twinkle-star',
    titleEn: 'Twinkle Twinkle Little Star',
    titleTa: 'மின்னும் நட்சத்திரம்',
    language: 'en',
    durationSec: 110,
    icon: '⭐',
    image: '/images/songs-preview.jpg',
    isPremium: false,
    status: 'published',
    lyricsEn: [
      'Twinkle, twinkle, little star',
      'How I wonder what you are',
      'Up above the world so high',
      'Like a diamond in the sky',
    ],
    lyricsTa: [
      'மின்னும் மின்னும் சின்ன நட்சத்திரமே',
      'நீ யார் என்று வியக்கிறேன்',
      'உலகத்திற்கு மேலே உயரத்தில்',
      'வானில் வைரம் போல் ஒளிர்கிறாய்',
    ],
  },
  {
    slug: 'kai-veesamma',
    titleEn: 'Kai Veesamma Kai Veesu',
    titleTa: 'கை வீசம்மா கை வீசு',
    language: 'ta',
    durationSec: 100,
    icon: '👋',
    image: '/images/songs-preview.jpg',
    isPremium: true,
    status: 'published',
    lyricsTa: [
      'கை வீசம்மா கை வீசு',
      'பள்ளிக்குப் போகலாம் கை வீசு',
      'பாடம் படிக்கலாம் கை வீசு',
      'பரிசு பெறலாம் கை வீசு',
    ],
    lyricsEn: [
      'Swing your hands, little friend',
      'Let us walk happily to school',
      'Let us read and learn new things',
      'And cheer with bright smiles!',
    ],
  },
  {
    slug: 'abc-song',
    titleEn: 'Sunny ABC Sing-Along',
    titleTa: 'ABC பாடல்',
    language: 'en',
    durationSec: 115,
    icon: '☀️',
    image: '/images/games-preview.jpg',
    isPremium: false,
    status: 'published',
    lyricsEn: [
      'A, B, C, D, E, F, G',
      'H, I, J, K, L, M, N, O, P',
      'Q, R, S, T, U, and V',
      'W, X, Y, and Z — happy are we!',
    ],
    lyricsTa: [
      'A, B, C, D, E, F, G',
      'H, I, J, K, L, M, N, O, P',
      'Q, R, S, T, U, V',
      'W, X, Y, Z — சேர்ந்து பாடுவோம்!',
    ],
  },
  {
    slug: 'wheels-on-bus',
    titleEn: 'Wheels on the Bus',
    titleTa: 'பேருந்து சக்கரங்கள்',
    language: 'en',
    durationSec: 140,
    icon: '🚌',
    image: '/images/cat-vehicles.jpg',
    isPremium: false,
    status: 'published',
    lyricsEn: [
      'The wheels on the bus go round and round',
      'Round and round, round and round',
      'The horn on the bus goes beep, beep, beep',
      'All through the happy town!',
    ],
    lyricsTa: [
      'பேருந்து சக்கரங்கள் உருளுகின்றன',
      'சுற்றிச் சுற்றி உருளுகின்றன',
      'பேருந்து ஒலிப்பான் பீப் பீப் என்கிறது',
      'நகரம் முழுவதும் மகிழ்ச்சியாகச் செல்கிறது!',
    ],
  },
  {
    slug: 'rainbow-colors',
    titleEn: 'Rainbow Colors Rhyme',
    titleTa: 'வானவில் நிறப் பாடல்',
    language: 'both',
    durationSec: 115,
    icon: '🌈',
    image: '/images/cat-shapes-colors.jpg',
    isPremium: true,
    status: 'published',
    lyricsEn: [
      'Red and orange, yellow bright',
      'Green and blue in morning light',
      'Purple shines up in the sky',
      'Seven colours floating high!',
    ],
    lyricsTa: [
      'சிவப்பும் ஆரஞ்சும் மஞ்சள் ஒளியும்',
      'பச்சையும் நீலமும் காலை வெயிலும்',
      'ஊதா வானில் மின்னுகிறதே',
      'ஏழு வண்ண வானவில் அழகே!',
    ],
  },
];

const STORY_ALIASES: Record<string, string> = {
  'kind-rabbit': 'kind-elephant',
  'paatti-vada': 'clever-crow',
  'star-friend': 'peacock-dance',
  'mango-tree': 'kind-elephant',
};

const SONG_ALIASES: Record<string, string> = {
  'nilaa-nilaa': 'nila-nila',
  'abc-groove': 'abc-song',
  'yanai-dance': 'kai-veesamma',
  'amma-inge-vaa': 'nila-nila',
  'kaakai-siraginile': 'kai-veesamma',
};

export function findDefaultStory(slug: string): StoryRecord {
  const normalized = STORY_ALIASES[slug] ?? slug;
  return DEFAULT_STORIES.find((s) => s.slug === normalized) ?? DEFAULT_STORIES[0];
}

export function findDefaultSong(slug: string): SongRecord {
  const normalized = SONG_ALIASES[slug] ?? slug;
  return DEFAULT_SONGS.find((s) => s.slug === normalized) ?? DEFAULT_SONGS[0];
}

export function formatDuration(durationSec: number): string {
  const mins = Math.floor(durationSec / 60);
  const secs = Math.floor(durationSec % 60);
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}
