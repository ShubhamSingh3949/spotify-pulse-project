import React, { useState } from "react";
import { Check, Copy, Layers, Sparkles } from "lucide-react";
import { BRAND_PALETTE, HOTSPOT_DETAILS } from "../data/pulseData";
import { SneakerStudioArt } from "./SneakerStudioArt";

export const ConceptSection: React.FC = () => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [activeHotspot, setActiveHotspot] = useState<string>("tongue");

  const currentSpot = HOTSPOT_DETAILS.find((h) => h.id === activeHotspot) ?? HOTSPOT_DETAILS[0];

  const handleCopyHex = async (hex: string) => {
    try {
      await navigator.clipboard.writeText(hex);
    } catch {
      // Clipboard API fallback silently tolerated in restricted contexts
    }
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1600);
  };

  return (
    <section id="concept" className="scroll-mt-20 border-b border-white/10 bg-[#090C0B] py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Sound -> Rhythm -> Style */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#1DB954]">
              01 / Brand Logic &amp; Visual System
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#F5F7F3] sm:text-4xl">
              From sound to street.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9DA79F] sm:text-base">
              PULSE translates Spotify’s emotional territory—not a literal app skin—into physical footwear built on three clear steps: sound, rhythm, and personal style.
            </p>
          </div>
          <div className="rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3 text-xs text-[#9DA79F]">
            <span className="font-mono-label text-[#B6FF3B]">POSITIONING:</span> Expressive everyday footwear for people who move to their own beat.
          </div>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {[
            { num: "01", title: "SOUND", desc: "Your soundtrack is personal. Tempo, texture, and mood already shape how you move through a city." },
            { num: "02", title: "RHYTHM", desc: "A beat becomes physical motion—waveform geometry sculpted directly into soles, ribs, and reflective piping." },
            { num: "03", title: "STYLE", desc: "Movement becomes identity. Compact audio badges and QR soundtracks turn personal taste visible." },
          ].map((pillar) => (
            <div
              key={pillar.num}
              className="rounded-2xl border border-white/10 bg-[#101513] p-6 transition hover:border-[#1DB954]/50"
            >
              <div className="font-mono-label text-xs text-[#1DB954]">{pillar.num}</div>
              <h3 className="mt-2 font-display text-xl font-bold text-[#F5F7F3]">{pillar.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9DA79F]">{pillar.desc}</p>
            </div>
          ))}
        </div>

        {/* Design System Color Tokens + Interactive Copy */}
        <div className="mt-12 rounded-3xl border border-white/10 bg-[#0D1210] p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#9DA79F]">
                Color Navigation System
              </span>
              <h3 className="mt-1 font-display text-xl font-bold text-[#F5F7F3]">
                A tight palette. A confident voice.
              </h3>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs text-[#9DA79F]">
              <Sparkles className="h-3.5 w-3.5 text-[#B6FF3B]" />
              Click any token to copy HEX
            </span>
          </div>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {BRAND_PALETTE.map((token) => (
              <button
                key={token.hex}
                type="button"
                onClick={() => void handleCopyHex(token.hex)}
                className="group flex flex-col justify-between rounded-2xl border border-white/10 bg-[#090C0B] p-4 text-left transition hover:border-white/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]"
              >
                <div
                  className="flex h-16 w-full items-end justify-between rounded-xl p-2.5 border border-white/10"
                  style={{ backgroundColor: token.hex }}
                >
                  <span
                    className={`font-mono-label text-[11px] font-bold ${
                      token.textDark ? "text-[#090C0B]" : "text-[#F5F7F3]"
                    }`}
                  >
                    {token.hex}
                  </span>
                  {copiedHex === token.hex ? (
                    <Check className={`h-4 w-4 ${token.textDark ? "text-[#090C0B]" : "text-[#1DB954]"}`} />
                  ) : (
                    <Copy className={`h-3.5 w-3.5 opacity-60 group-hover:opacity-100 ${token.textDark ? "text-[#090C0B]" : "text-[#F5F7F3]"}`} />
                  )}
                </div>
                <div className="mt-3">
                  <div className="font-mono-label text-[11px] font-bold text-[#F5F7F3]">{token.name}</div>
                  <div className="mt-1 text-xs leading-snug text-[#9DA79F]">{token.role}</div>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Tactile Product Detail Pin Explorer */}
        <div className="mt-12 grid items-center gap-8 rounded-3xl border border-white/10 bg-[#101513] p-6 sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="mb-2 flex items-center justify-between">
              <span className="font-mono-label text-xs uppercase tracking-[0.16em] text-[#1DB954]">
                Product Craftsmanship Anatomy
              </span>
              <span className="text-xs text-[#9DA79F]">Select pins 01–04</span>
            </div>
            <div className="rounded-2xl border border-white/10 bg-[#090C0B] p-4">
              <SneakerStudioArt
                id="pulse-one"
                showHotspots
                activeHotspot={activeHotspot}
                onSelectHotspot={setActiveHotspot}
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 text-xs font-medium text-[#B6FF3B]">
              <Layers className="h-4 w-4" />
              <span>Branding that earns its place</span>
            </div>
            <h3 className="mt-2 font-display text-2xl font-bold text-[#F5F7F3]">
              Clean silhouette, functional touchpoints.
            </h3>

            <div className="mt-5 grid grid-cols-2 gap-2.5">
              {HOTSPOT_DETAILS.map((spot) => {
                const selected = spot.id === activeHotspot;
                return (
                  <button
                    key={spot.id}
                    type="button"
                    onClick={() => setActiveHotspot(spot.id)}
                    className={`rounded-xl border px-3.5 py-2.5 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954] ${
                      selected
                        ? "border-[#1DB954] bg-[#1DB954]/15 text-[#F5F7F3]"
                        : "border-white/10 bg-white/[0.03] text-[#9DA79F] hover:border-white/25"
                    }`}
                  >
                    <div className="font-mono-label text-[10px] text-[#1DB954]">{spot.index}</div>
                    <div className="text-xs font-bold">{spot.title}</div>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl border border-[#1DB954]/30 bg-[#090C0B] p-5">
              <div className="flex items-center justify-between">
                <span className="font-mono-label text-xs text-[#1DB954]">
                  {currentSpot.index} // {currentSpot.zone}
                </span>
                <span className="rounded-full bg-[#1DB954]/15 px-2.5 py-0.5 font-mono-label text-[10px] text-[#B6FF3B]">
                  INSPECTED
                </span>
              </div>
              <h4 className="mt-2 font-display text-lg font-bold text-[#F5F7F3]">{currentSpot.title}</h4>
              <p className="mt-1.5 text-sm leading-relaxed text-[#9DA79F]">{currentSpot.detail}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
