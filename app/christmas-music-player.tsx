"use client";

import { useState, useRef, useEffect } from "react";

// Free-to-use instrumental Christmas music (public domain)
const TRACK_URL =
  "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";
// ^ Replace with your preferred royalty-free Christmas instrumental URL

export default function ChristmasMusicPlayer() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(false);
  const [started, setStarted] = useState(false); // first interaction guard
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const audio = new Audio(TRACK_URL);
    audio.loop = true;
    audio.volume = 0.22;
    audioRef.current = audio;
    return () => {
      audio.pause();
      audio.src = "";
    };
  }, []);

  function handlePlayPause() {
    const audio = audioRef.current;
    if (!audio) return;
    if (!started) setStarted(true);
    if (playing) {
      audio.pause();
      setPlaying(false);
    } else {
      audio.play().then(() => setPlaying(true)).catch(() => {});
    }
  }

  function handleMute() {
    const audio = audioRef.current;
    if (!audio) return;
    audio.muted = !muted;
    setMuted(!muted);
  }

  if (!visible) return null;

  return (
    <div
      className="fixed bottom-6 left-4 z-[1000] flex flex-col items-start gap-2"
      aria-label="Christmas music player"
    >
      {!started ? (
        /* Invite button — shown before first interaction */
        <button
          onClick={handlePlayPause}
          className="flex items-center gap-2 px-3.5 py-2 rounded-2xl text-xs font-bold shadow-2xl border transition-all"
          style={{
            background: "linear-gradient(135deg,#1a4a1a,#8b0000)",
            borderColor: "rgba(212,175,55,0.5)",
            color: "#fdf6e3",
          }}
          title="Play Christmas Ambience"
        >
          <span className="text-base">🎄</span>
          <span>Play Christmas Ambience 🎵</span>
        </button>
      ) : (
        /* Mini player controls */
        <div
          className="flex items-center gap-2 px-3 py-2 rounded-2xl text-xs font-bold shadow-2xl border"
          style={{
            background: "linear-gradient(135deg,#1a3a1a,#5a0000)",
            borderColor: "rgba(212,175,55,0.45)",
            color: "#fdf6e3",
          }}
        >
          <span className="text-base">🎄</span>
          <span className="hidden sm:inline text-[11px] font-semibold opacity-80">
            Christmas Ambience
          </span>
          {/* Play / Pause */}
          <button
            onClick={handlePlayPause}
            title={playing ? "Pause" : "Play"}
            className="w-7 h-7 rounded-full flex items-center justify-center hover:brightness-125 transition"
            style={{ background: "rgba(212,175,55,0.25)" }}
          >
            {playing ? "⏸" : "▶"}
          </button>
          {/* Mute / Unmute */}
          <button
            onClick={handleMute}
            title={muted ? "Unmute" : "Mute"}
            className="w-7 h-7 rounded-full flex items-center justify-center hover:brightness-125 transition"
            style={{ background: "rgba(212,175,55,0.25)" }}
          >
            {muted ? "🔇" : "🔊"}
          </button>
          {/* Close */}
          <button
            onClick={() => { audioRef.current?.pause(); setVisible(false); }}
            title="Close player"
            className="w-5 h-5 rounded-full flex items-center justify-center opacity-50 hover:opacity-100 transition text-[10px]"
          >
            ✕
          </button>
        </div>
      )}
    </div>
  );
}
