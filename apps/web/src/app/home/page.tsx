import { AppShell } from '@/components/AppShell';
import { FeatureCard, MascotBanner } from '@/components/ui';

export default function HomePage() {
  return (
    <AppShell>
      <MascotBanner
        message="Hi little friend! What would you like to discover today?"
        tamilMessage="வணக்கம் செல்லமே! இன்று என்ன கற்றுக்கொள்ளலாம்?"
      />

      <section className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
        <FeatureCard
          href="/learn/tamil"
          icon="அ"
          title="Tamil Learning"
          subtitle="தமிழ் எழுத்துக்கள் & சொற்கள்"
          bgClass="bg-pastelPeach"
          badge="Free + Pro"
        />
        <FeatureCard
          href="/learn/english"
          icon="A"
          title="English Learning"
          subtitle="ABC Phonics & Sight Words"
          bgClass="bg-pastelSky"
          badge="Free + Pro"
        />
        <FeatureCard
          href="/songs"
          icon="🎵"
          title="Songs Library"
          subtitle="Sing-along Tamil & English rhymes"
          bgClass="bg-pastelLavender"
        />
        <FeatureCard
          href="/stories"
          icon="📖"
          title="Stories Library"
          subtitle="Illustrated moral & bedtime tales"
          bgClass="bg-pastelMint"
        />
        <FeatureCard
          href="/vocabulary"
          icon="🍎"
          title="Vocabulary"
          subtitle="Animals, fruits, colors & numbers"
          bgClass="bg-amber-50"
        />
        <FeatureCard
          href="/games"
          icon="🎮"
          title="Learning Games"
          subtitle="Fun matching & sound quizzes"
          bgClass="bg-rose-50"
        />
      </section>
    </AppShell>
  );
}
