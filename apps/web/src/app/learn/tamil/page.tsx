import { AppShell } from '@/components/AppShell';
import { SampleNotice } from '@/components/ui';

const UYIR_EZHUTHUKKAL = ['அ', 'ஆ', 'இ', 'ஈ', 'உ', 'ஊ', 'எ', 'ஏ', 'ஐ', 'ஒ', 'ஓ', 'ஔ'];

export default function TamilLearningPage() {
  return (
    <AppShell
      title="Tamil Learning • தமிழ் கற்றல்"
      subtitle="Tap any letter to hear the Tamil Female Teacher voice (audio connects in Phase 4)."
      showBack
    >
      <SampleNotice />
      <section>
        <h2 className="mb-3 text-lg font-extrabold text-gray-800">உயிர் எழுத்துக்கள் (Vowels)</h2>
        <div className="grid grid-cols-3 gap-4 sm:grid-cols-4 md:grid-cols-6">
          {UYIR_EZHUTHUKKAL.map((letter) => (
            <button
              key={letter}
              type="button"
              className="flex h-24 flex-col items-center justify-center rounded-3xl bg-pastelPeach text-4xl font-extrabold text-kuttyCoral shadow-md transition hover:-translate-y-1 hover:bg-orange-100"
            >
              <span>{letter}</span>
              <span className="mt-1 text-[10px] font-bold text-gray-500">Tap to hear</span>
            </button>
          ))}
        </div>
      </section>
    </AppShell>
  );
}
