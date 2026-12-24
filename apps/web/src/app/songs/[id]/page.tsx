'use client';

import { useEffect, useRef, useState } from 'react';
import { AppShell } from '@/components/AppShell';
import { findDefaultSong, formatDuration, type SongRecord } from '@/data/mediaCatalog';
import { fetchSong } from '@/lib/cmsClient';
import { playCelebration, playTone, speakText, stopSpeaking } from '@/lib/audioEngine';
import { awardStars, loadProgress, type KuttyProgressState } from '@/lib/progressStore';

const SPEEDS = [0.75, 1.0, 1.25] as const;

export default function SongPlayerPage({ params }: { params: { id: string } }) {
  const [song, setSong] = useState<SongRecord>(() => findDefaultSong(params.id));
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeLine, setActiveLine] = useState(0);
  const [speed, setSpeed] = useState<number>(1.0);
  const [progress, setProgress] = useState<KuttyProgressState | null>(null);
  const [completedToast, setCompletedToast] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    setProgress(loadProgress());
    let active = true;
    fetchSong(params.id).then((res) => {
      if (active) {
        setSong(res.item);
        setActiveLine(0);
      }
    });
    return () => {
      active = false;
      if (timerRef.current) clearInterval(timerRef.current);
      stopSpeaking();
    };
  }, [params.id]);

  const lyricsCount = Math.max(song.lyricsEn.length, song.lyricsTa.length, 1);
  const muted = progress?.muted ?? false;

  const stopPlayback = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    stopSpeaking();
    setIsPlaying(false);
  };

  const speakLine = (idx: number) => {
    const primaryLang = song.language === 'ta' ? 'ta' : 'en';
    const text =
      primaryLang === 'ta'
        ? song.lyricsTa[idx] ?? song.lyricsEn[idx] ?? song.titleTa
        : song.lyricsEn[idx] ?? song.lyricsTa[idx] ?? song.titleEn;

    const melody = [392, 440, 493.88, 523.25, 587.33];
    playTone(melody[idx % melody.length], 0.2, 'triangle', 0.1, muted);
    speakText({
      text,
      lang: primaryLang,
      voiceMode: primaryLang === 'ta' ? 'tamil_female' : progress?.voiceMode ?? 'english_female',
      muted,
      rate: 0.85 * speed,
    });
  };

  const startPlayback = (fromLine = activeLine) => {
    stopPlayback();
    setIsPlaying(true);
    setActiveLine(fromLine);
    speakLine(fromLine);

    const intervalMs = Math.max(1600, Math.round(3200 / speed));
    let current = fromLine;
    timerRef.current = setInterval(() => {
      current += 1;
      if (current >= lyricsCount) {
        stopPlayback();
        setActiveLine(0);
        playCelebration(muted);
        awardStars(`Sang "${song.titleEn}"`, 'Songs', 2, undefined, {
          songSlug: song.slug,
          activityKey: `song:${song.slug}`,
        });
        setCompletedToast(true);
        setTimeout(() => setCompletedToast(false), 3000);
        return;
      }
      setActiveLine(current);
      speakLine(current);
    }, intervalMs);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopPlayback();
    } else {
      startPlayback(activeLine);
    }
  };

  const handleRepeat = () => {
    setActiveLine(0);
    startPlayback(0);
  };

  return (
    <AppShell
      title={`${song.titleEn} • ${song.titleTa}`}
      subtitle={`Duration: ${formatDuration(song.durationSec)} • ${
        song.language === 'ta' ? 'Tamil' : song.language === 'en' ? 'English' : 'Bilingual'
      } Rhyme`}
      showBack
      backHref="/songs"
    >
      {completedToast && (
        <div className="mb-4 rounded-2xl bg-emerald-100 px-4 py-3 text-center text-sm font-black text-emerald-800">
          🎉 Wonderful singing! You earned +2 stars!
        </div>
      )}

      <div className="rounded-3xl bg-white p-6 shadow-md">
        {song.videoUrl ? (
          <video
            controls
            src={song.videoUrl}
            poster={song.image}
            className="aspect-video w-full rounded-2xl bg-black object-cover"
          />
        ) : (
          <div className="relative flex aspect-video w-full flex-col items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-pastelSky via-pastelLavender to-pastelPeach text-center">
            {song.image && (
              <img
                src={song.image}
                alt={song.titleEn}
                className="absolute inset-0 h-full w-full object-cover opacity-35"
              />
            )}
            <span className={`relative z-10 text-6xl ${isPlaying ? 'animate-bounce' : ''}`}>
              {song.icon ?? '🎵'}
            </span>
            <p className="relative z-10 mt-3 text-lg font-black text-gray-900">
              {song.language === 'ta'
                ? song.lyricsTa[activeLine] ?? song.titleTa
                : song.lyricsEn[activeLine] ?? song.titleEn}
            </p>
            <p className="relative z-10 mt-1 text-sm font-bold text-kuttyTeal">
              {song.language === 'ta'
                ? song.lyricsEn[activeLine] ?? song.titleEn
                : song.lyricsTa[activeLine] ?? song.titleTa}
            </p>
          </div>
        )}

        {song.audioUrl && (
          <audio controls src={song.audioUrl} className="mt-4 w-full" />
        )}

        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleTogglePlay}
              className="rounded-full bg-kuttyCoral px-6 py-2.5 text-sm font-extrabold text-white shadow transition hover:opacity-90"
            >
              {isPlaying ? '⏸ Pause' : '▶ Play Sing-Along'}
            </button>
            <button
              type="button"
              onClick={handleRepeat}
              className="rounded-full bg-pastelSky px-5 py-2.5 text-sm font-bold text-kuttyTeal transition hover:bg-sky-100"
            >
              ↻ Repeat
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs font-bold text-gray-600">
            <span>Speed:</span>
            {SPEEDS.map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSpeed(s)}
                className={`rounded-full px-3 py-1 transition ${
                  speed === s ? 'bg-kuttyTeal text-white' : 'bg-gray-100 text-gray-600'
                }`}
              >
                {s}x
              </button>
            ))}
          </div>
        </div>

        {(song.lyricsEn.length > 0 || song.lyricsTa.length > 0) && (
          <div className="mt-6 space-y-2 rounded-2xl bg-gray-50 p-4">
            <p className="mb-2 text-xs font-extrabold uppercase tracking-wide text-gray-500">
              Sing-Along Lyrics • பாடல் வரிகள்
            </p>
            {Array.from({ length: lyricsCount }).map((_, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => startPlayback(idx)}
                className={`block w-full rounded-xl px-3 py-2 text-left transition ${
                  idx === activeLine
                    ? 'bg-pastelLavender font-extrabold text-purple-900 shadow-sm'
                    : 'hover:bg-white'
                }`}
              >
                {song.lyricsEn[idx] && (
                  <p className="text-sm text-gray-900">{song.lyricsEn[idx]}</p>
                )}
                {song.lyricsTa[idx] && (
                  <p className="text-xs font-semibold text-kuttyTeal">{song.lyricsTa[idx]}</p>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
