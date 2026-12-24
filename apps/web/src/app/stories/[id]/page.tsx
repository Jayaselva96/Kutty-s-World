'use client';

import { useEffect, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { findDefaultStory, type StoryRecord } from '@/data/mediaCatalog';
import { fetchStory } from '@/lib/cmsClient';
import { playCelebration, playTap, speakText, stopSpeaking } from '@/lib/audioEngine';
import { awardStars, loadProgress, type KuttyProgressState } from '@/lib/progressStore';

export default function StoryReaderPage({ params }: { params: { id: string } }) {
  const [story, setStory] = useState<StoryRecord>(() => findDefaultStory(params.id));
  const [pageIdx, setPageIdx] = useState(0);
  const [lang, setLang] = useState<'both' | 'en' | 'ta'>('both');
  const [progress, setProgress] = useState<KuttyProgressState | null>(null);
  const [completedBanner, setCompletedBanner] = useState(false);

  useEffect(() => {
    setProgress(loadProgress());
    let active = true;
    fetchStory(params.id).then((res) => {
      if (active) {
        setStory(res.item);
        setPageIdx(0);
      }
    });
    return () => {
      active = false;
      stopSpeaking();
    };
  }, [params.id]);

  const pages =
    story.pages && story.pages.length > 0
      ? story.pages
      : [
          {
            pageNumber: 1,
            emoji: story.icon ?? '📖',
            textEn: story.summaryEn,
            textTa: story.summaryTa,
          },
        ];

  const currentPage = pages[Math.min(pageIdx, pages.length - 1)];
  const isFirst = pageIdx === 0;
  const isLast = pageIdx >= pages.length - 1;
  const muted = progress?.muted ?? false;

  const handleReadAloud = () => {
    const readLang = lang === 'ta' ? 'ta' : 'en';
    const text = readLang === 'ta' ? currentPage.textTa : currentPage.textEn;
    speakText({
      text,
      lang: readLang,
      voiceMode: readLang === 'ta' ? 'tamil_female' : progress?.voiceMode ?? 'english_female',
      muted,
      rate: 0.86,
    });
  };

  const handleNext = () => {
    stopSpeaking();
    if (!isLast) {
      playTap(muted);
      setPageIdx((i) => i + 1);
    } else if (!completedBanner) {
      playCelebration(muted);
      awardStars(`Read "${story.titleEn}"`, 'Stories', 3, undefined, {
        storySlug: story.slug,
        activityKey: `story:${story.slug}`,
      });
      setCompletedBanner(true);
    }
  };

  const handlePrev = () => {
    stopSpeaking();
    if (!isFirst) {
      playTap(muted);
      setPageIdx((i) => i - 1);
    }
  };

  return (
    <AppShell
      title={`${story.titleEn} • ${story.titleTa}`}
      subtitle={`Page ${pageIdx + 1} of ${pages.length}`}
      showBack
      backHref="/stories"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex gap-2">
          {(['both', 'en', 'ta'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setLang(mode)}
              className={`rounded-full px-3.5 py-1 text-xs font-extrabold transition ${
                lang === mode ? 'bg-kuttyCoral text-white shadow' : 'bg-white text-gray-700'
              }`}
            >
              {mode === 'both' ? 'Both' : mode === 'en' ? 'English' : 'தமிழ்'}
            </button>
          ))}
        </div>
        <div className="flex gap-1.5">
          {pages.map((p, idx) => (
            <button
              key={p.pageNumber}
              type="button"
              aria-label={`Go to page ${p.pageNumber}`}
              onClick={() => {
                stopSpeaking();
                setPageIdx(idx);
              }}
              className={`h-2.5 rounded-full transition ${
                idx === pageIdx ? 'w-7 bg-kuttyCoral' : 'w-2.5 bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      {completedBanner && (
        <div className="mb-4 rounded-2xl bg-emerald-100 px-4 py-3 text-center text-sm font-black text-emerald-800">
          🎉 Great reading! You earned +3 stars for finishing {story.titleEn}!
        </div>
      )}

      <div className="rounded-3xl bg-white p-6 shadow-md">
        <div className="relative flex h-60 items-center justify-center overflow-hidden rounded-2xl bg-pastelPeach text-7xl">
          {currentPage.image || story.image ? (
            <>
              <img
                src={currentPage.image ?? story.image}
                alt={story.titleEn}
                className="h-full w-full object-cover"
              />
              <div className="absolute bottom-3 right-3 flex h-14 w-14 items-center justify-center rounded-2xl bg-white/90 text-3xl shadow">
                {currentPage.emoji ?? story.icon ?? '📖'}
              </div>
            </>
          ) : (
            currentPage.emoji ?? story.icon ?? '📖'
          )}
        </div>

        <div className="mt-5 space-y-3 text-center">
          {(lang === 'both' || lang === 'en') && (
            <p className="text-lg font-bold leading-relaxed text-gray-800">{currentPage.textEn}</p>
          )}
          {(lang === 'both' || lang === 'ta') && (
            <p className="text-base font-bold leading-relaxed text-kuttyTeal">
              {currentPage.textTa}
            </p>
          )}
        </div>

        {isLast && (story.moralEn || story.moralTa) && (
          <div className="mt-5 rounded-2xl bg-amber-50 p-4 text-center">
            <p className="text-[11px] font-extrabold uppercase tracking-wide text-amber-700">
              Moral of the Story • நீதி
            </p>
            {(lang === 'both' || lang === 'en') && story.moralEn && (
              <p className="mt-1 text-sm font-bold text-gray-800">{story.moralEn}</p>
            )}
            {(lang === 'both' || lang === 'ta') && story.moralTa && (
              <p className="mt-1 text-sm font-bold text-kuttyCoral">{story.moralTa}</p>
            )}
          </div>
        )}

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            disabled={isFirst}
            onClick={handlePrev}
            className="rounded-full bg-gray-100 px-5 py-2.5 text-sm font-bold text-gray-700 transition hover:bg-gray-200 disabled:opacity-40"
          >
            ← Previous
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleReadAloud}
              className="rounded-full bg-kuttyTeal px-5 py-2.5 text-sm font-bold text-white shadow transition hover:opacity-90"
            >
              🔊 Read Aloud
            </button>
            <button
              type="button"
              onClick={stopSpeaking}
              className="rounded-full bg-gray-100 px-4 py-2.5 text-sm font-bold text-gray-600 hover:bg-gray-200"
            >
              ⏹ Stop
            </button>
          </div>

          <button
            type="button"
            onClick={handleNext}
            className="rounded-full bg-kuttyCoral px-5 py-2.5 text-sm font-bold text-white shadow transition hover:opacity-90"
          >
            {isLast ? 'Finish ⭐' : 'Next →'}
          </button>
        </div>
      </div>
    </AppShell>
  );
}
