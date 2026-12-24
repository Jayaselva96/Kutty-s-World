'use client';

import Link from 'next/link';
import { useState } from 'react';
import { AppShell } from '@/components/AppShell';
import {
  DAILY_LEARNING_ITEMS,
  GAME_PREVIEWS,
  LEARNING_CATEGORIES,
  PARENT_BENEFITS,
  SONG_PREVIEWS,
  STORY_PREVIEWS,
  type DisplayLanguage,
} from '@/data/homepageData';

function BilingualHeading({
  en,
  ta,
  lang,
  className = '',
}: {
  en: string;
  ta: string;
  lang: DisplayLanguage;
  className?: string;
}) {
  if (lang === 'en') {
    return <h2 className={className}>{en}</h2>;
  }
  if (lang === 'ta') {
    return <h2 className={className}>{ta}</h2>;
  }
  return (
    <div>
      <h2 className={className}>{en}</h2>
      <p className="mt-1 text-base font-bold text-kuttyTeal md:text-lg">{ta}</p>
    </div>
  );
}

export default function HomePage() {
  const [lang, setLang] = useState<DisplayLanguage>('both');
  const [songTab, setSongTab] = useState<'ta' | 'en'>('ta');

  const visibleSongs = SONG_PREVIEWS.filter((s) => s.language === songTab);

  return (
    <AppShell language={lang} onLanguageChange={setLang} fullWidth>
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-pastelSky via-[#FFF9EE] to-pastelPeach/70">
        <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 md:grid-cols-2 md:py-16 lg:gap-12">
          <div className="animate-fade-in-up text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-white/90 px-4 py-1.5 text-xs font-extrabold text-kuttyTeal shadow-sm">
              <span>🌈</span>
              <span>
                {lang === 'ta'
                  ? '2–5 வயது குழந்தைகளுக்கான இருமொழி கற்றல்'
                  : lang === 'en'
                    ? 'Bilingual Preschool Learning • Ages 2–5'
                    : 'Ages 2–5 • இருமொழி கற்றல்'}
              </span>
            </span>

            {(lang === 'both' || lang === 'en') && (
              <h1 className="mt-4 text-3xl font-black leading-tight text-gray-900 sm:text-4xl lg:text-5xl">
                Welcome to Kutty&apos;s World!
              </h1>
            )}
            {(lang === 'both' || lang === 'ta') && (
              <p
                className={`font-black leading-snug text-kuttyCoral ${
                  lang === 'ta'
                    ? 'mt-4 text-2xl sm:text-3xl lg:text-4xl'
                    : 'mt-2 text-lg sm:text-xl lg:text-2xl'
                }`}
              >
                குட்டீஸ் உலகத்திற்கு அன்புடன் வரவேற்கிறோம்!
              </p>
            )}

            <div className="mt-4 space-y-1">
              {(lang === 'both' || lang === 'en') && (
                <p className="text-base font-bold text-gray-700 sm:text-lg">
                  Learn, Play, Explore and Grow!
                </p>
              )}
              {(lang === 'both' || lang === 'ta') && (
                <p className="text-sm font-bold text-kuttyTeal sm:text-base">
                  கற்றுக்கொள், விளையாடு, ஆராய்ந்து மகிழ்!
                </p>
              )}
            </div>

            <div className="mt-7 flex flex-wrap items-center justify-center gap-3 md:justify-start">
              <Link
                href="#categories"
                className="inline-flex items-center gap-2 rounded-full bg-kuttyCoral px-6 py-3.5 text-sm font-extrabold text-white shadow-md transition hover:-translate-y-0.5 hover:shadow-lg sm:text-base"
              >
                <span>🚀</span>
                <span>{lang === 'ta' ? 'கற்றலைத் தொடங்கு' : 'Start Learning'}</span>
              </Link>
              <Link
                href="/stories"
                className="inline-flex items-center gap-2 rounded-full border-2 border-kuttyTeal/20 bg-white px-6 py-3.5 text-sm font-extrabold text-kuttyTeal shadow-sm transition hover:-translate-y-0.5 hover:bg-pastelMint sm:text-base"
              >
                <span>📖</span>
                <span>{lang === 'ta' ? 'கதைகளைப் படி' : 'Explore Stories'}</span>
              </Link>
            </div>
          </div>

          <div className="animate-float-slow relative">
            <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-xl">
              <img
                src="/images/hero-banner.jpg"
                alt="Friendly baby elephant mascot waving with monkey, rabbit, peacock, and Tamil and English alphabet blocks"
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* DAILY LEARNING SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <BilingualHeading
            en="Daily Learning"
            ta="இன்றைய கற்றல்"
            lang={lang}
            className="text-2xl font-black text-gray-900 md:text-3xl"
          />
          <span className="rounded-full bg-kuttySun/20 px-3.5 py-1 text-xs font-extrabold text-amber-900">
            ✨ {lang === 'ta' ? 'ஒவ்வொரு நாளும் புதியது' : 'Fresh Pick for Today'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {DAILY_LEARNING_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className={`group flex flex-col items-center rounded-3xl ${item.bgClass} p-4 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-md`}
            >
              {item.image ? (
                <div className="h-20 w-full overflow-hidden rounded-2xl bg-white shadow-sm">
                  <img
                    src={item.image}
                    alt={`${item.valueEn} - ${item.valueTa}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition group-hover:scale-105"
                  />
                </div>
              ) : (
                <div className="flex h-20 w-20 items-center justify-center rounded-2xl bg-white/90 text-4xl font-black text-gray-900 shadow-sm transition group-hover:scale-105">
                  {item.icon}
                </div>
              )}
              <p className="mt-3 text-[11px] font-bold uppercase tracking-wide text-gray-500">
                {lang === 'ta' ? item.labelTa : item.labelEn}
              </p>
              <p className="mt-1 text-sm font-black text-gray-900">
                {lang === 'ta' ? item.valueTa : item.valueEn}
              </p>
              {lang === 'both' && (
                <p className="mt-0.5 text-xs font-bold text-kuttyTeal">{item.valueTa}</p>
              )}
            </Link>
          ))}
        </div>
      </section>

      {/* EXPLORE LEARNING CATEGORIES (12 CARDS) */}
      <section id="categories" className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-8 text-center">
          <BilingualHeading
            en="Explore Learning Categories"
            ta="கற்றல் பிரிவுகளை ஆராயுங்கள்"
            lang={lang}
            className="text-2xl font-black text-gray-900 md:text-4xl"
          />
          <p className="mx-auto mt-2 max-w-2xl text-sm font-semibold text-gray-600 md:text-base">
            {lang === 'ta'
              ? 'தமிழ் மற்றும் ஆங்கிலத்தில் 12 அழகிய கற்றல் பிரிவுகள்'
              : 'Twelve colourful, bite-sized learning worlds crafted for curious little minds.'}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {LEARNING_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              href={cat.href}
              className={`group flex flex-col overflow-hidden rounded-3xl border border-white/80 ${cat.bgClass} shadow-sm transition hover:-translate-y-1 hover:shadow-lg`}
            >
              <div className="relative h-40 w-full overflow-hidden bg-white/60">
                {cat.image ? (
                  <img
                    src={cat.image}
                    alt={`${cat.en} - ${cat.ta}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center">
                    <span className="text-6xl font-black drop-shadow-sm transition group-hover:scale-110">
                      {cat.icon}
                    </span>
                  </div>
                )}
              </div>

              <div className="flex flex-1 flex-col p-4">
                {(lang === 'both' || lang === 'en') && (
                  <h3 className="text-lg font-black text-gray-900">{cat.en}</h3>
                )}
                {(lang === 'both' || lang === 'ta') && (
                  <p className={`text-sm font-extrabold ${cat.accentClass}`}>
                    {cat.ta}
                  </p>
                )}
                <p className="mt-1.5 flex-1 text-xs font-medium text-gray-600">
                  {lang === 'ta' ? cat.descriptionTa : cat.descriptionEn}
                </p>
                <span className="mt-4 inline-flex w-fit items-center gap-1 rounded-full bg-white px-4 py-1.5 text-xs font-extrabold text-gray-900 shadow-sm transition group-hover:bg-kuttyCoral group-hover:text-white">
                  <span>{lang === 'ta' ? 'ஆராய்' : 'Explore'}</span>
                  <span>→</span>
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* STORIES PREVIEW */}
      <section className="bg-white/70 py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <BilingualHeading
              en="Stories Preview"
              ta="சிறுவர் கதைகள்"
              lang={lang}
              className="text-2xl font-black text-gray-900 md:text-3xl"
            />
            <Link
              href="/stories"
              className="rounded-full bg-pastelMint px-4 py-2 text-xs font-extrabold text-kuttyTeal transition hover:brightness-95"
            >
              {lang === 'ta' ? 'அனைத்து கதைகளும் →' : 'View All Stories →'}
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {STORY_PREVIEWS.map((story) => (
              <div
                key={story.id}
                className="group flex flex-col overflow-hidden rounded-3xl border border-gray-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="relative h-48 w-full overflow-hidden bg-pastelPeach/40">
                  <img
                    src={story.image}
                    alt={`${story.en} - ${story.ta}`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <span
                    className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-extrabold shadow-sm ${story.badgeColor}`}
                  >
                    {story.ageGroup}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  {(lang === 'both' || lang === 'en') && (
                    <h3 className="text-lg font-black text-gray-900">{story.en}</h3>
                  )}
                  {(lang === 'both' || lang === 'ta') && (
                    <p className="text-sm font-extrabold text-kuttyTeal">{story.ta}</p>
                  )}
                  <p className="mt-2 flex-1 text-xs font-medium leading-relaxed text-gray-600">
                    {lang === 'ta' ? story.summaryTa : story.summaryEn}
                  </p>
                  <Link
                    href={story.href}
                    className="mt-4 inline-flex w-fit items-center gap-1.5 rounded-full bg-pastelSky px-4 py-2 text-xs font-extrabold text-sky-900 transition hover:bg-kuttyTeal hover:text-white"
                  >
                    <span>📖</span>
                    <span>{lang === 'ta' ? 'கதையைப் படி' : 'Read Story'}</span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SONGS & RHYMES PREVIEW */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <BilingualHeading
            en="Songs & Rhymes Preview"
            ta="பாடல்கள் மற்றும் ரைம்ஸ்"
            lang={lang}
            className="text-2xl font-black text-gray-900 md:text-3xl"
          />

          <div className="flex items-center gap-2 rounded-full bg-pastelLavender p-1">
            <button
              type="button"
              onClick={() => setSongTab('ta')}
              className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
                songTab === 'ta'
                  ? 'bg-white text-purple-800 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              🎵 தமிழ் பாடல்கள்
            </button>
            <button
              type="button"
              onClick={() => setSongTab('en')}
              className={`rounded-full px-4 py-1.5 text-xs font-extrabold transition ${
                songTab === 'en'
                  ? 'bg-white text-purple-800 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              🎶 English Rhymes
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          {visibleSongs.map((song) => (
            <Link
              key={song.id}
              href={song.href}
              className="group flex flex-col overflow-hidden rounded-3xl border border-purple-100 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="relative h-44 w-full overflow-hidden bg-pastelLavender/50">
                <img
                  src={song.image}
                  alt={`${song.en} - ${song.ta}`}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                />
                <span className="absolute bottom-3 right-3 rounded-full bg-white/95 px-2.5 py-0.5 text-[11px] font-extrabold text-gray-800 shadow-sm">
                  {song.duration}
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-base font-black text-gray-900">
                  {songTab === 'ta' ? song.ta : song.en}
                </h3>
                <p className="mt-0.5 text-xs font-bold text-purple-700">
                  {songTab === 'ta' ? song.en : song.ta}
                </p>
                <p className="mt-3 text-xs font-extrabold text-kuttyTeal">
                  {lang === 'ta' ? 'பாடல் நூலகத்தில் காண்க →' : 'Open Songs Library →'}
                </p>
              </div>
            </Link>
          ))}
        </div>
        <p className="mt-4 text-center text-xs font-medium text-gray-500">
          {lang === 'ta'
            ? 'எந்தப் பாடலையும் தட்டி வரிகளுடனும் குரல் ஒலியுடனும் சேர்ந்து பாடலாம்.'
            : 'Tap any song to sing along with bilingual lyrics and read-aloud audio.'}
        </p>
      </section>

      {/* FUN LEARNING GAMES PREVIEW */}
      <section className="bg-gradient-to-br from-pastelMint/60 via-white to-pastelSky/60 py-12">
        <div className="mx-auto max-w-7xl px-4">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
            <BilingualHeading
              en="Fun Learning Games"
              ta="மகிழ்ச்சியான கற்றல் விளையாட்டுகள்"
              lang={lang}
              className="text-2xl font-black text-gray-900 md:text-3xl"
            />
            <Link
              href="/games"
              className="rounded-full bg-kuttyCoral px-4 py-2 text-xs font-extrabold text-white shadow-sm transition hover:brightness-95"
            >
              {lang === 'ta' ? 'விளையாடத் தொடங்கு →' : 'Play All Games →'}
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="overflow-hidden rounded-3xl border-4 border-white bg-white shadow-md lg:col-span-1">
              <img
                src="/images/games-preview.jpg"
                alt="Baby elephant mascot playing with wooden puzzle pieces and counting beads"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-3">
              {GAME_PREVIEWS.map((game) => (
                <Link
                  key={game.id}
                  href={game.href}
                  className={`group flex flex-col rounded-3xl ${game.bgClass} p-4 shadow-sm transition hover:-translate-y-1 hover:shadow-md`}
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl font-black shadow-sm transition group-hover:scale-110">
                    {game.icon}
                  </div>
                  <h3 className="mt-3 text-base font-black text-gray-900">
                    {lang === 'ta' ? game.ta : game.en}
                  </h3>
                  {lang === 'both' && (
                    <p className="text-xs font-bold text-kuttyTeal">{game.ta}</p>
                  )}
                  <p className="mt-1 flex-1 text-xs font-medium text-gray-600">
                    {lang === 'ta' ? game.descriptionTa : game.descriptionEn}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PARENT INFORMATION SECTION */}
      <section className="mx-auto max-w-7xl px-4 py-12">
        <div className="rounded-[2rem] border border-sky-100 bg-white p-6 shadow-sm md:p-10">
          <div className="mb-8 text-center">
            <BilingualHeading
              en="Why Parents Love Kutty's World"
              ta="பெற்றோர்கள் ஏன் குட்டீஸ் உலகத்தை விரும்புகிறார்கள்?"
              lang={lang}
              className="text-2xl font-black text-gray-900 md:text-3xl"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {PARENT_BENEFITS.map((item) => (
              <div
                key={item.en}
                className="rounded-3xl bg-pastelSky/40 p-4 text-center"
              >
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-2xl shadow-sm">
                  {item.icon}
                </div>
                <h3 className="mt-3 text-sm font-black text-gray-900">
                  {lang === 'ta' ? item.ta : item.en}
                </h3>
                <p className="mt-1 text-xs font-medium text-gray-600">
                  {lang === 'ta' ? item.descTa : item.descEn}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              href="/parent"
              className="inline-flex items-center gap-2 rounded-full bg-pastelLavender px-6 py-3 text-sm font-extrabold text-purple-900 shadow-sm transition hover:bg-purple-200"
            >
              <span>👨‍👩‍👧</span>
              <span>
                {lang === 'ta'
                  ? 'பெற்றோர் பகுதிக்குச் செல்லவும்'
                  : 'Visit Parent Information'}
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="mt-8 border-t border-sky-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-kuttySun to-kuttyCoral text-xl shadow-sm">
                🐘
              </span>
              <div>
                <p className="text-base font-black text-gray-900">
                  Kutty&apos;s World
                </p>
                <p className="text-xs font-bold text-kuttyTeal">குட்டீஸ் உலகம்</p>
              </div>
            </div>
            <p className="mt-3 text-xs font-medium leading-relaxed text-gray-600">
              Little Hearts, Big Discoveries! A bilingual Tamil and English
              preschool learning space designed for children aged 2–5.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-black text-gray-900">
              Learning Categories
            </h3>
            <ul className="mt-3 space-y-2 text-xs font-semibold text-gray-600">
              <li>
                <Link href="/learn/tamil" className="hover:text-kuttyTeal">
                  Tamil Letters (தமிழ்)
                </Link>
              </li>
              <li>
                <Link href="/learn/english" className="hover:text-kuttyTeal">
                  English Alphabet
                </Link>
              </li>
              <li>
                <Link href="/stories" className="hover:text-kuttyTeal">
                  Stories (கதைகள்)
                </Link>
              </li>
              <li>
                <Link href="/songs" className="hover:text-kuttyTeal">
                  Songs &amp; Rhymes (பாடல்கள்)
                </Link>
              </li>
              <li>
                <Link href="/vocabulary" className="hover:text-kuttyTeal">
                  Vocabulary (சொற்கள்)
                </Link>
              </li>
              <li>
                <Link href="/games" className="hover:text-kuttyTeal">
                  Games (விளையாட்டு)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-black text-gray-900">
              Parent Information
            </h3>
            <ul className="mt-3 space-y-2 text-xs font-semibold text-gray-600">
              <li>
                <Link href="/parent" className="hover:text-kuttyTeal">
                  Parent Dashboard
                </Link>
              </li>
              <li>
                <Link href="/profile" className="hover:text-kuttyTeal">
                  Child Profile
                </Link>
              </li>
              <li>
                <Link href="/settings" className="hover:text-kuttyTeal">
                  Settings
                </Link>
              </li>
              <li>
                <Link href="/language" className="hover:text-kuttyTeal">
                  Language Preferences
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-black text-gray-900">
              About &amp; Support
            </h3>
            <ul className="mt-3 space-y-2 text-xs font-semibold text-gray-600">
              <li>
                <Link href="/parent" className="hover:text-kuttyTeal">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link href="/settings" className="hover:text-kuttyTeal">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/settings" className="hover:text-kuttyTeal">
                  Terms &amp; Conditions
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-100 bg-pastelSky/40 py-4 text-center text-xs font-semibold text-gray-600">
          © {new Date().getFullYear()} Kutty&apos;s World (குட்டீஸ் உலகம்). All
          rights reserved.
        </div>
      </footer>
    </AppShell>
  );
}
