import { AppShell } from '@/components/AppShell';
import { SampleNotice } from '@/components/ui';

const ADMIN_MODULES = [
  { icon: '📚', title: 'Content CMS', desc: 'Add, edit, publish/unpublish Tamil & English content.' },
  { icon: '🎙️', title: 'Voice Profiles', desc: 'Configure Tamil Female, English Female & Character voices.' },
  { icon: '✨', title: 'AI Story Generator', desc: 'Generate page-by-page stories, prompts & narration.' },
  { icon: '🎵', title: 'AI Song Generator', desc: 'Generate original lyrics, structure & video prompts.' },
  { icon: '🖼️', title: 'AI Image Generator', desc: 'Create consistent mascot & educational illustrations.' },
  { icon: '🎬', title: 'AI Video Generator', desc: 'Track pending, processing, completed & failed jobs.' },
];

export default function AdminDashboardPage() {
  return (
    <AppShell
      title="Admin Dashboard"
      subtitle="Kutty's World CMS, Voice Service & AI Content Studio (RBAC connects in Phases 3–5 & 9)."
      showBack
    >
      <SampleNotice />
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {ADMIN_MODULES.map((mod) => (
          <div key={mod.title} className="rounded-3xl bg-white p-5 shadow-md">
            <div className="text-3xl">{mod.icon}</div>
            <h2 className="mt-3 text-base font-extrabold text-gray-900">{mod.title}</h2>
            <p className="mt-1 text-xs text-gray-600">{mod.desc}</p>
          </div>
        ))}
      </div>
    </AppShell>
  );
}
