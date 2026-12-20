import Link from 'next/link';
import { AppShell } from '@/components/AppShell';
import { SampleNotice } from '@/components/ui';

const SAMPLE_STORIES = [
  { id: 'kind-rabbit', title: 'The Kind Little Rabbit', lang: 'English', pages: 6, free: true, icon: '🐰' },
  { id: 'paatti-vada', title: 'Paatti and the Clever Crow', lang: 'Tamil', pages: 8, free: true, icon: '🐦‍⬛' },
  { id: 'star-friend', title: 'Mini the Little Star', lang: 'English', pages: 7, free: false, icon: '⭐' },
  { id: 'mango-tree', title: 'The Sharing Mango Tree', lang: 'Tamil', pages: 6, free: false, icon: '🥭' },
];

export default function StoriesLibraryPage() {
  return (
    <AppShell
      title="Stories Library • கதைகள்"
      subtitle="Read warm, illustrated moral and bedtime stories together."
      showBack
    >
      <SampleNotice />
      <div className="grid gap-4 sm:grid-cols-2">
        {SAMPLE_STORIES.map((story) => (
          <Link
            key={story.id}
            href={`/stories/${story.id}`}
            className="flex items-center gap-4 rounded-3xl bg-white p-5 shadow-md transition hover:-translate-y-0.5"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-pastelMint text-3xl">
              {story.icon}
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h2 className="text-base font-extrabold text-gray-900">{story.title}</h2>
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                    story.free ? 'bg-pastelMint text-kuttyTeal' : 'bg-amber-100 text-amber-800'
                  }`}
                >
                  {story.free ? 'FREE' : 'PREMIUM'}
                </span>
              </div>
              <p className="mt-1 text-xs font-medium text-gray-500">
                {story.lang} • {story.pages} pages
              </p>
            </div>
          </Link>
        ))}
      </div>
    </AppShell>
  );
}
