import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Disc3, Play, Radio, Square } from "lucide-react";
import { SNEAKER_COLLECTION, SneakerId } from "../data/pulseData";

interface HeroSectionProps {
  activeMoodId: SneakerId;
  isPlaying: boolean;
  beatStep: number;
  onSelectMood: (id: SneakerId) => void;
  onToggleAudio: () => void;
}

const WAVE_BARS = [24, 48, 72, 40, 88, 62, 95, 52, 78, 38, 84, 60, 44, 92, 56, 70, 36, 80, 50, 66];

export const HeroSection: React.FC<HeroSectionProps> = ({
  activeMoodId,
  isPlaying,
  beatStep,
  onSelectMood,
  onToggleAudio,
}) => {
  const activeShoe = SNEAKER_COLLECTION.find((s) => s.id === activeMoodId) ?? SNEAKER_COLLECTION[0];

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-[#090C0B] noise-grid"
    >
      {/* Ambient radial lighting */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-[#1DB954]/15 blur-[130px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 right-1/6 h-80 w-80 rounded-full bg-[#B6FF3B]/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-12 lg:px-8 lg:py-20">
        {/* Editorial Left Copy */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="lg:col-span-6"
        >
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[#1DB954]/40 bg-[#1DB954]/10 px-3.5 py-1.5">
            <Radio className="h-3.5 w-3.5 text-[#1DB954]" />
            <span className="font-mono-label text-[11px] font-medium tracking-[0.16em] text-[#B6FF3B]">
              BRAND EXTENSION CONCEPT • 2026
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold leading-[0.98] tracking-tight text-[#F5F7F3] sm:text-6xl lg:text-[64px]">
            WEAR YOUR{" "}
            <span className="bg-gradient-to-r from-[#1DB954] via-[#4FE37E] to-[#B6FF3B] bg-clip-text text-transparent">
              RHYTHM.
            </span>
          </h1>

          <p className="mt-5 max-w-xl text-base leading-relaxed text-[#9DA79F] sm:text-lg">
            Music is personal. Movement is personal, too.{" "}
            <strong className="font-semibold text-[#F5F7F3]">Spotify PULSE</strong> turns the emotional energy of sound into expressive everyday footwear—linking tactile silhouettes with live QR soundtracks.
          </p>

          {/* Interactive BPM Mood Switcher */}
          <div className="mt-7 rounded-2xl border border-white/10 bg-[#101513]/90 p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono-label text-[11px] uppercase tracking-[0.16em] text-[#9DA79F]">
                Live Beat Tuner • Preview Silhouette Tempo
              </span>
              <span className="font-mono-label text-xs text-[#1DB954]">
                {activeShoe.bpm} BPM • {activeShoe.subtitle}
              </span>
            </div>

            <div className="mt-3 grid grid-cols-3 gap-2">
              {SNEAKER_COLLECTION.map((shoe) => {
                const selected = shoe.id === activeMoodId;
                return (
                  <button
                    key={shoe.id}
                    type="button"
                    onClick={() => onSelectMood(shoe.id)}
                    className={`rounded-xl border px-3 py-2.5 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954] ${
                      selected
                        ? "border-[#1DB954] bg-[#1DB954]/15 text-[#F5F7F3]"
                        : "border-white/10 bg-white/[0.03] text-[#9DA79F] hover:border-white/25 hover:text-[#F5F7F3]"
                    }`}
                  >
                    <div className="font-mono-label text-[10px] text-[#B6FF3B]">{shoe.bpm} BPM</div>
                    <div className="mt-0.5 text-xs font-bold sm:text-sm">{shoe.name}</div>
                  </button>
                );
              })}
            </div>

            {/* Interactive Waveform Visualizer + Synth Control */}
            <div className="mt-4 flex items-center gap-3 rounded-xl border border-white/10 bg-[#090C0B] px-3.5 py-2.5">
              <button
                type="button"
                onClick={onToggleAudio}
                aria-label={isPlaying ? "Stop rhythm pulse preview" : "Play rhythm pulse preview"}
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#1DB954] text-[#090C0B] transition hover:scale-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF3B]"
              >
                {isPlaying ? <Square className="h-3.5 w-3.5 fill-current" /> : <Play className="h-3.5 w-3.5 fill-current ml-0.5" />}
              </button>

              <div className="flex h-8 flex-1 items-end gap-1 overflow-hidden" aria-hidden="true">
                {WAVE_BARS.map((baseH, idx) => {
                  const boosted = isPlaying
                    ? Math.max(20, Math.min(100, baseH * (0.65 + ((beatStep + idx) % 4) * 0.16)))
                    : baseH * 0.45;
                  return (
                    <div
                      key={idx}
                      className="flex-1 rounded-full transition-all duration-150"
                      style={{
                        height: `${boosted}%`,
                        backgroundColor:
                          idx % 5 === 0
                            ? "#B6FF3B"
                            : isPlaying
                              ? "#1DB954"
                              : "rgba(157,167,159,0.45)",
                      }}
                    />
                  );
                })}
              </div>

              <div className="hidden text-right sm:block">
                <div className="font-mono-label text-[10px] text-[#9DA79F]">SOUNDTRACK</div>
                <div className="text-xs font-semibold text-[#F5F7F3]">{activeShoe.playlistName}</div>
              </div>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <a
              href="#collection"
              className="inline-flex items-center gap-2 rounded-full bg-[#1DB954] px-6 py-3.5 text-sm font-bold text-[#090C0B] transition hover:bg-[#25d364] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF3B]"
            >
              Explore Collection
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#frequency"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-sm font-semibold text-[#F5F7F3] transition hover:border-[#B6FF3B] hover:text-[#B6FF3B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]"
            >
              <Disc3 className="h-4 w-4 text-[#1DB954]" />
              Find Your Frequency
            </a>
          </div>
        </motion.div>

        {/* Visual Right Stage */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="lg:col-span-6"
        >
          <div className="relative overflow-hidden rounded-3xl border border-white/15 bg-[#101513] shadow-[0_30px_90px_rgba(0,0,0,0.75)]">
            <img
              src="/images/hero-lifestyle.jpg"
              alt="Athlete striding across urban bridge at dusk wearing stealth black sneakers with glowing Spotify Signal Green sole accents"
              className="aspect-[16/11] w-full object-cover object-center"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#090C0B] via-[#090C0B]/20 to-transparent" />

            <div className="absolute inset-x-4 bottom-4 flex flex-wrap items-end justify-between gap-3 rounded-2xl border border-white/15 bg-[#090C0B]/85 p-4 backdrop-blur-md">
              <div>
                <div className="font-mono-label text-[10px] tracking-[0.18em] text-[#1DB954]">
                  ACTIVE EDITORIAL LOOK • FIND YOUR FREQUENCY
                </div>
                <div className="mt-1 font-display text-lg font-bold text-[#F5F7F3]">
                  {activeShoe.name} — {activeShoe.colorway}
                </div>
                <div className="text-xs text-[#9DA79F]">{activeShoe.frequencyTag}</div>
              </div>
              <a
                href="#collection"
                className="rounded-full bg-[#B6FF3B] px-4 py-2 text-xs font-bold text-[#090C0B] transition hover:brightness-105"
              >
                ₹{activeShoe.priceInr.toLocaleString("en-IN")} • View Drop
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
