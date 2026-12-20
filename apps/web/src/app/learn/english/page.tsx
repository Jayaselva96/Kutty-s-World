import { AppShell } from '@/components/AppShell';
import { SampleNotice } from '@/components/ui';

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

export default function EnglishLearningPage() {
  return (
    <AppShell
      title="English Learning • ABC Phonics"
      subtitle="Tap any letter to practice sounds with our English Female Teacher voice."
      showBack
    >
      <SampleNotice />
      <div className="grid grid-cols-4 gap-3 sm:grid-cols-6 md:grid-cols-7">
        {LETTERS.map((letter, idx) => (
          <button
            key={letter}
            type="button"
            className={`flex h-20 flex-col items-center justify-center rounded-3xl text-3xl font-extrabold shadow-md transition hover:-translate-y-1 ${
              idx < 10 ? 'bg-pastelSky text-kuttyTeal' : 'bg-white text-gray-800'
            }`}
          >
            <span>{letter}</span>
            <span className="text-[10px] font-semibold text-gray-400">{idx < 10 ? 'Free' : 'Pro'}</span>
          </button>
        ))}
      </div>
    </AppShell>
  );
}
