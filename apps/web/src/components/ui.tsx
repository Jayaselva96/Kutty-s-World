import Link from 'next/link';

export function FeatureCard({
  href,
  icon,
  title,
  subtitle,
  bgClass = 'bg-white',
  badge,
}: {
  href: string;
  icon: string;
  title: string;
  subtitle: string;
  bgClass?: string;
  badge?: string;
}) {
  return (
    <Link
      href={href}
      className={`group relative block rounded-3xl ${bgClass} p-5 shadow-md transition hover:-translate-y-1 hover:shadow-lg`}
    >
      {badge && (
        <span className="absolute right-3 top-3 rounded-full bg-white/90 px-2.5 py-0.5 text-[10px] font-extrabold text-kuttyCoral shadow-sm">
          {badge}
        </span>
      )}
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-white/80 text-3xl shadow-sm transition group-hover:scale-105">
        {icon}
      </div>
      <h3 className="mt-4 text-lg font-extrabold text-gray-900">{title}</h3>
      <p className="mt-1 text-xs font-medium text-gray-600">{subtitle}</p>
    </Link>
  );
}

export function MascotBanner({
  message,
  tamilMessage,
}: {
  message: string;
  tamilMessage?: string;
}) {
  return (
    <div className="flex flex-col items-center gap-4 rounded-3xl bg-gradient-to-r from-pastelPeach via-white to-pastelLavender p-5 shadow-sm sm:flex-row">
      <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-gradient-to-br from-kuttySun to-kuttyCoral text-5xl shadow-md">
        🐘
      </div>
      <div className="text-center sm:text-left">
        <p className="text-base font-extrabold text-gray-900 md:text-lg">{message}</p>
        {tamilMessage && <p className="mt-1 text-sm font-semibold text-kuttyTeal">{tamilMessage}</p>}
      </div>
    </div>
  );
}

export function SampleNotice() {
  return (
    <div className="mb-4 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-semibold text-amber-800">
      Sample UI preview data — database-driven CMS and live media will connect in Phases 3 &amp; 4.
    </div>
  );
}
