'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import styles from './page.module.css';

const TOTAL_DURATION_MS = 14000; // 14s within 12?15s window

export default function Home() {
  const [started, setStarted] = useState(false);
  const [scene, setScene] = useState<number>(0);
  const musicRef = useRef<HTMLAudioElement | null>(null);
  const heartbeatRef = useRef<HTMLAudioElement | null>(null);

  const schedule = useMemo(
    () => [
      { id: 1, start: 0, end: 2000 }, // 0?2s
      { id: 2, start: 2000, end: 4000 }, // 2?4s
      { id: 3, start: 4000, end: 7000 }, // 4?7s
      { id: 4, start: 7000, end: 10000 }, // 7?10s
      { id: 5, start: 10000, end: 13000 }, // 10?13s
      { id: 6, start: 13000, end: TOTAL_DURATION_MS }, // 13?14s outro
    ],
    []
  );

  useEffect(() => {
    if (!started) return;

    const timers: number[] = [];

    schedule.forEach((slot, idx) => {
      timers.push(
        window.setTimeout(() => {
          setScene(idx + 1);
        }, slot.start)
      );
    });

    // Stop after end
    timers.push(
      window.setTimeout(() => {
        setScene(6);
      }, TOTAL_DURATION_MS)
    );

    // Start audio (best-effort)
    try {
      musicRef.current?.play().catch(() => {});
      heartbeatRef.current?.play().catch(() => {});
    } catch {}

    return () => {
      timers.forEach(clearTimeout);
    };
  }, [started, schedule]);

  return (
    <main className={styles.stage}>
      {/* Audio elements (royalty-free placeholders) */}
      <audio ref={musicRef} src="https://cdn.pixabay.com/download/audio/2021/10/26/audio_2f003145d3.mp3?filename=inspiring-ambient-113138.mp3" preload="auto" />
      <audio ref={heartbeatRef} src="https://cdn.pixabay.com/download/audio/2022/03/10/audio_85e7d1c74b.mp3?filename=heartbeat-110845.mp3" preload="auto" />

      {!started && (
        <button className={styles.startButton} onClick={() => setStarted(true)}>
          ????
        </button>
      )}

      {/* Scene 1: 0?2s */}
      <Scene visible={started && scene === 1}>
        <MovingLightBackground />
        <Caption>???? ???? ????????</Caption>
      </Scene>

      {/* Scene 2: 2?4s */}
      <Scene visible={started && scene === 2}>
        <FogBackground />
        <ForkIcon />
        <Caption>??? ?????? ???? ????? ?????? ?????? ??????.</Caption>
      </Scene>

      {/* Scene 3: 4?7s */}
      <Scene visible={started && scene === 3}>
        <GlowBackground />
        <Compass />
        <Caption>????? ???????</Caption>
      </Scene>

      {/* Scene 4: 7?10s */}
      <Scene visible={started && scene === 4}>
        <ElegantBook />
        <Caption>7 ????? ???? ?????? ????? ?? ??? ????????.</Caption>
      </Scene>

      {/* Scene 5: 10?13s */}
      <Scene visible={started && scene === 5}>
        <SereneBackground />
        <WritingPerson />
        <Caption>???? ????? ??????? ???? ????.</Caption>
      </Scene>

      {/* Scene 6: 13?14s Outro */}
      <Scene visible={started && scene === 6}>
        <Outro />
      </Scene>
    </main>
  );
}

function Scene({ visible, children }: { visible: boolean; children: React.ReactNode }) {
  return <section className={`${visible ? 'show' : 'hide'} scene`}>{children}</section>;
}

function Caption({ children }: { children: React.ReactNode }) {
  return <div className="caption">{children}</div>;
}

function MovingLightBackground() {
  return <div className="bg moving-light" />;
}

function FogBackground() {
  return <div className="bg fog" />;
}

function GlowBackground() {
  return <div className="bg glow" />;
}

function SereneBackground() {
  return <div className="bg serene" />;
}

function ForkIcon() {
  return (
    <svg className="icon" viewBox="0 0 200 200" aria-hidden>
      <path d="M100 170v-80" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <path d="M100 90c-30 0-50-20-50-50" stroke="currentColor" strokeWidth="6" fill="none" />
      <path d="M100 90c30 0 50-20 50-50" stroke="currentColor" strokeWidth="6" fill="none" />
      <circle cx="100" cy="30" r="6" fill="currentColor" />
    </svg>
  );
}

function Compass() {
  return (
    <svg className="compass" viewBox="0 0 200 200" aria-hidden>
      <defs>
        <radialGradient id="g" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff8" />
          <stop offset="100%" stopColor="#fff0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="60" fill="url(#g)" />
      <circle cx="100" cy="100" r="58" stroke="#ffffffaa" strokeWidth="2" fill="none" />
      <polygon points="100,45 110,105 100,95 90,105" fill="#ffcc66" />
      <circle cx="100" cy="100" r="3" fill="#fff" />
    </svg>
  );
}

function ElegantBook() {
  return (
    <div className="book">
      <div className="book-spine" />
      <div className="book-cover">
        <div className="book-title">????? ??????</div>
      </div>
    </div>
  );
}

function WritingPerson() {
  return (
    <svg className="icon" viewBox="0 0 200 200" aria-hidden>
      <circle cx="100" cy="60" r="18" fill="currentColor" />
      <path d="M60 140c0-22 18-40 40-40s40 18 40 40" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      <path d="M120 130l30 30" stroke="#ffcc66" strokeWidth="6" strokeLinecap="round" />
      <path d="M145 155l10 5" stroke="#ffcc66" strokeWidth="6" strokeLinecap="round" />
    </svg>
  );
}

function Outro() {
  return (
    <div className="outro">
      <div className="logo-glow" />
      <div className="outro-text">????? ??????</div>
    </div>
  );
}
