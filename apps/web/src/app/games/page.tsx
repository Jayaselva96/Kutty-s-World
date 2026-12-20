import { AppShell } from '@/components/AppShell';
import { SampleNotice } from '@/components/ui';

const GAMES = [
  { icon: '🔤', title: 'Match the Letter', desc: 'Connect Tamil & English letters with fun pictures.', bg: 'bg-pastelSky' },
  { icon: '🔊', title: 'Guess the Sound', desc: 'Listen to the mascot and pick the right animal.', bg: 'bg-pastelPeach' },
  { icon: '🎨', title: 'Color Explorer', desc: 'Tap bright objects to learn color names.', bg: 'bg-pastelLavender' },
  { icon: '🔢', title: 'Count the Fruits', desc: 'Gentle counting games for ages 2–5.', bg: 'bg-pastelMint' },
];

export default function GamesPage() {
  return (
    <AppShell
      title="Learning Games • விளையாட்டுகள்"
      subtitle="Playful, pressure-free games that build confidence."
      showBack
    >
      <SampleNotice />
      <div className="grid gap-4 sm:grid-cols-2">
        {GAMES.map((g) => (
          <div key={g.title} className={`rounded-3xl ${g.bg} p-6 shadow-md`}>
            <div className="text-4xl">{g.icon}</div>
            <h2 className="mt-3 text-lg font-extrabold text-gray-900">{g.title}</h2>
            <p className="mt-1 text-sm text-gray-600">{g.desc}</p>
            <button type="button" className="mt-4 rounded-full bg-white px-5 py-2 text-xs font-extrabold text-kuttyTeal shadow-sm">
              Play Soon
            </button>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
