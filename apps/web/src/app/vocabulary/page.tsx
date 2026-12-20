import { AppShell } from '@/components/AppShell';
import { SampleNotice } from '@/components/ui';

const WORDS = [
  { icon: '🍎', en: 'Apple', ta: 'ஆப்பிள்' },
  { icon: '🐘', en: 'Elephant', ta: 'யானை' },
  { icon: '🌻', en: 'Sunflower', ta: 'சூரியகாந்தி' },
  { icon: '🐱', en: 'Cat', ta: 'பூனை' },
  { icon: '🍌', en: 'Banana', ta: 'வாழைப்பழம்' },
  { icon: '🌈', en: 'Rainbow', ta: 'வானவில்' },
];

export default function VocabularyPage() {
  return (
    <AppShell
      title="Vocabulary • சொற்களஞ்சியம்"
      subtitle="Build everyday Tamil and English words with picture flashcards."
      showBack
    >
      <SampleNotice />
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        {WORDS.map((w) => (
          <div key={w.en} className="rounded-3xl bg-white p-6 text-center shadow-md transition hover:-translate-y-1">
            <div className="text-5xl">{w.icon}</div>
            <h2 className="mt-3 text-lg font-extrabold text-gray-900">{w.en}</h2>
            <p className="text-sm font-bold text-kuttyTeal">{w.ta}</p>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
