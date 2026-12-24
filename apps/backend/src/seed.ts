import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDatabase } from './config/database';
import { LearningItem, Story, Song, ChildProfile } from './models';

const SEED_ITEMS = [
  { slug: 'dog', category: 'animals', group: 'domestic', en: 'Dog', ta: 'நாய்', emoji: '🐶', soundText: 'Bow wow!', ageLevel: 1, isPremium: false },
  { slug: 'cat', category: 'animals', group: 'domestic', en: 'Cat', ta: 'பூனை', emoji: '🐱', soundText: 'Meow meow!', ageLevel: 1, isPremium: false },
  { slug: 'cow', category: 'animals', group: 'domestic', en: 'Cow', ta: 'பசு', emoji: '🐮', soundText: 'Moo!', ageLevel: 1, isPremium: false },
  { slug: 'lion', category: 'animals', group: 'wild', en: 'Lion', ta: 'சிங்கம்', emoji: '🦁', soundText: 'Roar!', ageLevel: 1, isPremium: false },
  { slug: 'elephant', category: 'animals', group: 'wild', en: 'Elephant', ta: 'யானை', emoji: '🐘', soundText: 'Pawoo!', ageLevel: 1, isPremium: false },
  { slug: 'parrot', category: 'animals', group: 'birds', en: 'Parrot', ta: 'கிளி', emoji: '🦜', soundText: 'Squawk!', ageLevel: 1, isPremium: false },
  { slug: 'red', category: 'colors', en: 'Red', ta: 'சிவப்பு', emoji: '🍎', colorHex: '#EF4444', ageLevel: 1, isPremium: false },
  { slug: 'blue', category: 'colors', en: 'Blue', ta: 'நீலம்', emoji: '🫐', colorHex: '#3B82F6', ageLevel: 1, isPremium: false },
  { slug: 'yellow', category: 'colors', en: 'Yellow', ta: 'மஞ்சள்', emoji: '🌻', colorHex: '#FACC15', ageLevel: 1, isPremium: false },
  { slug: 'circle', category: 'shapes', en: 'Circle', ta: 'வட்டம்', emoji: '⭕', colorHex: '#38BDF8', ageLevel: 1, isPremium: false },
  { slug: 'triangle', category: 'shapes', en: 'Triangle', ta: 'முக்கோணம்', emoji: '🔺', colorHex: '#F43F5E', ageLevel: 1, isPremium: false },
  { slug: 'apple', category: 'fruits_vegetables', group: 'fruits', en: 'Apple', ta: 'ஆப்பிள்', emoji: '🍎', ageLevel: 2, isPremium: false },
  { slug: 'mango', category: 'fruits_vegetables', group: 'fruits', en: 'Mango', ta: 'மாம்பழம்', emoji: '🥭', ageLevel: 2, isPremium: false },
  { slug: 'carrot', category: 'fruits_vegetables', group: 'vegetables', en: 'Carrot', ta: 'கேரட்', emoji: '🥕', ageLevel: 2, isPremium: false },
];

const SEED_STORIES = [
  {
    slug: 'clever-crow',
    titleEn: 'The Clever Crow',
    titleTa: 'புத்திசாலி காகம்',
    summaryEn: 'A thirsty crow uses pebbles to raise water in a pot.',
    summaryTa: 'தாகமாக இருந்த காகம் கற்களைப் போட்டு தண்ணீர் குடித்த கதை.',
    image: '/images/story-clever-crow.jpg',
    ageLevel: 1,
    isPremium: false,
  },
  {
    slug: 'lion-and-mouse',
    titleEn: 'The Lion and the Mouse',
    titleTa: 'சிங்கமும் எலியும்',
    summaryEn: 'A tiny mouse helps a mighty lion when he needs it most.',
    summaryTa: 'ஒரு சின்ன எலி பெரிய சிங்கத்திற்கு உதவிய கதை.',
    image: '/images/story-lion-mouse.jpg',
    ageLevel: 1,
    isPremium: false,
  },
  {
    slug: 'tortoise-and-hare',
    titleEn: 'The Tortoise and the Hare',
    titleTa: 'ஆமையும் முயலும்',
    summaryEn: 'Slow and steady wins the race!',
    summaryTa: 'பொறுமையும் முயற்சியும் எப்போதும் வெல்லும்.',
    image: '/images/story-tortoise-hare.jpg',
    ageLevel: 2,
    isPremium: true,
  },
];

const SEED_SONGS = [
  { slug: 'nila-nila', titleEn: 'Nila Nila Odi Vaa', titleTa: 'நிலா நிலா ஓடி வா', language: 'ta', durationSec: 95, image: '/images/songs-preview.jpg', isPremium: false },
  { slug: 'twinkle-star', titleEn: 'Twinkle Twinkle Little Star', titleTa: 'மின்னும் நட்சத்திரம்', language: 'en', durationSec: 110, image: '/images/songs-preview.jpg', isPremium: false },
  { slug: 'kai-veesamma', titleEn: 'Kai Veesamma Kai Veesu', titleTa: 'கை வீசம்மா கை வீசு', language: 'ta', durationSec: 100, image: '/images/songs-preview.jpg', isPremium: true },
];

async function runSeed() {
  await connectDatabase();

  for (const item of SEED_ITEMS) {
    await LearningItem.updateOne({ slug: item.slug }, { $set: item }, { upsert: true });
  }
  for (const story of SEED_STORIES) {
    await Story.updateOne({ slug: story.slug }, { $set: story }, { upsert: true });
  }
  for (const song of SEED_SONGS) {
    await Song.updateOne({ slug: song.slug }, { $set: song }, { upsert: true });
  }

  const existingProfile = await ChildProfile.findOne({ name: 'Kutty' });
  if (!existingProfile) {
    await ChildProfile.create({ name: 'Kutty', age: 3, ageLevel: 1, stars: 12 });
  }

  console.log(
    `[seed] Seeded ${SEED_ITEMS.length} learning items, ${SEED_STORIES.length} stories, ${SEED_SONGS.length} songs, and default child profile.`
  );
  await mongoose.disconnect();
}

runSeed().catch((err) => {
  console.error('[seed] Failed:', err);
  process.exit(1);
});
