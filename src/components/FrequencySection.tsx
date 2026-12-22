import React, { useState } from "react";
import { Check, Disc3, Play, QrCode, RotateCcw, Sparkles, Square } from "lucide-react";
import { QRCodeSVG } from "qrcode.react";
import {
  FREQUENCY_PROFILES,
  FREQUENCY_QUIZ,
  SNEAKER_COLLECTION,
  SneakerId,
  SneakerProduct,
} from "../data/pulseData";

interface FrequencySectionProps {
  activeMoodId: SneakerId;
  isPlaying: boolean;
  onSelectMood: (id: SneakerId) => void;
  onToggleAudioForShoe: (product: SneakerProduct) => void;
  onAddToCart: (product: SneakerProduct, size: string) => void;
}

export const FrequencySection: React.FC<FrequencySectionProps> = ({
  activeMoodId,
  isPlaying,
  onSelectMood,
  onToggleAudioForShoe,
  onAddToCart,
}) => {
  const [answers, setAnswers] = useState<Record<string, SneakerId>>({});
  const [activeTrackIdx, setActiveTrackIdx] = useState<number>(0);
  const [copiedQrLink, setCopiedQrLink] = useState(false);

  const answerCount = Object.keys(answers).length;

  const computeRecommendedId = (): SneakerId => {
    if (answerCount === 0) return activeMoodId;
    const tally: Record<SneakerId, number> = {
      "pulse-one": 0,
      "pulse-flow": 0,
      "pulse-afterhours": 0,
    };
    Object.values(answers).forEach((target) => {
      tally[target] += 1;
    });
    return (Object.entries(tally).sort((a, b) => b[1] - a[1])[0]?.[0] as SneakerId) ?? activeMoodId;
  };

  const matchedId = computeRecommendedId();
  const profile = FREQUENCY_PROFILES[matchedId];
  const matchedShoe = SNEAKER_COLLECTION.find((s) => s.id === matchedId) ?? SNEAKER_COLLECTION[0];

  const handleSelectOption = (questionId: string, target: SneakerId) => {
    const next = { ...answers, [questionId]: target };
    setAnswers(next);
    // Live update mood preview to reflect respondent affinity
    const tally: Record<SneakerId, number> = { "pulse-one": 0, "pulse-flow": 0, "pulse-afterhours": 0 };
    Object.values(next).forEach((t) => {
      tally[t] += 1;
    });
    const top = Object.entries(tally).sort((a, b) => b[1] - a[1])[0]?.[0] as SneakerId;
    if (top) onSelectMood(top);
  };

  const handleCopyPayload = async () => {
    try {
      await navigator.clipboard.writeText(profile.qrPayload);
    } catch {
      // Clipboard blocked in restricted frames; visual feedback still confirms interaction
    }
    setCopiedQrLink(true);
    window.setTimeout(() => setCopiedQrLink(false), 1600);
  };

  return (
    <section id="frequency" className="scroll-mt-20 border-b border-white/10 bg-[#090C0B] py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div>
            <div className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#1DB954]">
              03 / Campaign Experience — Find Your Frequency
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#F5F7F3] sm:text-4xl">
              MOVE DIFFERENT. SOUND DIFFERENT.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9DA79F] sm:text-base">
              No two people move through life in the same way. Match your tempo and sonic mood to unlock a curated PULSE silhouette and scannable soundtrack QR pass.
            </p>
          </div>
          {answerCount > 0 && (
            <button
              type="button"
              onClick={() => {
                setAnswers({});
                setActiveTrackIdx(0);
              }}
              className="inline-flex items-center gap-1.5 self-start rounded-full border border-white/15 px-4 py-2 text-xs text-[#9DA79F] hover:border-white/30 hover:text-[#F5F7F3]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset Matcher
            </button>
          )}
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Interactive Quiz Column */}
          <div className="space-y-5 lg:col-span-7">
            {FREQUENCY_QUIZ.map((q) => (
              <div key={q.id} className="rounded-2xl border border-white/10 bg-[#101513] p-5">
                <div className="font-display text-base font-bold text-[#F5F7F3]">{q.prompt}</div>
                <div className="mt-3.5 grid gap-2.5 sm:grid-cols-3">
                  {q.options.map((opt) => {
                    const selected = answers[q.id] === opt.target;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => handleSelectOption(q.id, opt.target)}
                        className={`flex flex-col justify-between rounded-xl border p-3.5 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954] ${
                          selected
                            ? "border-[#1DB954] bg-[#1DB954]/15"
                            : "border-white/10 bg-[#090C0B] hover:border-white/25"
                        }`}
                      >
                        <div className="text-xs font-bold text-[#F5F7F3]">{opt.label}</div>
                        <div className="mt-1.5 text-[11px] leading-snug text-[#9DA79F]">{opt.detail}</div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Real-Time Matched Result + Playlist + QR Card */}
          <div className="lg:col-span-5">
            <div className="sticky top-24 rounded-3xl border border-[#1DB954]/40 bg-gradient-to-b from-[#111915] to-[#090C0B] p-6 shadow-[0_25px_70px_rgba(29,185,84,0.12)]">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 font-mono-label text-[11px] text-[#B6FF3B]">
                  <Sparkles className="h-3.5 w-3.5 text-[#1DB954]" />
                  {answerCount === 3 ? "FREQUENCY LOCKED" : "LIVE FREQUENCY PREVIEW"}
                </span>
                <span className="font-mono-label text-[11px] text-[#9DA79F]">
                  {profile.frequencyRange}
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold text-[#F5F7F3]">
                {profile.headline}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#9DA79F]">{profile.summary}</p>

              {/* Curated Playlist Preview */}
              <div className="mt-5 rounded-2xl border border-white/10 bg-[#090C0B] p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="font-mono-label text-[10px] text-[#1DB954]">{profile.curator}</div>
                    <div className="text-sm font-bold text-[#F5F7F3]">{profile.playlistTitle}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleAudioForShoe(matchedShoe)}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[#1DB954] px-3.5 py-2 text-xs font-bold text-[#090C0B] transition hover:bg-[#25d364]"
                  >
                    {isPlaying && activeMoodId === matchedId ? (
                      <>
                        <Square className="h-3 w-3 fill-current" /> Stop
                      </>
                    ) : (
                      <>
                        <Play className="h-3 w-3 fill-current" /> Play Beat
                      </>
                    )}
                  </button>
                </div>

                <div className="mt-3 space-y-1.5">
                  {profile.tracks.map((track, idx) => {
                    const isTrackSelected = activeTrackIdx === idx;
                    return (
                      <button
                        key={track.title}
                        type="button"
                        onClick={() => setActiveTrackIdx(idx)}
                        className={`flex w-full items-center justify-between rounded-xl px-3 py-2 text-left text-xs transition ${
                          isTrackSelected
                            ? "bg-[#1DB954]/15 text-[#F5F7F3]"
                            : "text-[#9DA79F] hover:bg-white/5"
                        }`}
                      >
                        <span className="flex items-center gap-2.5 truncate">
                          <Disc3 className={`h-3.5 w-3.5 shrink-0 ${isTrackSelected ? "text-[#1DB954]" : "text-[#9DA79F]"}`} />
                          <span className="truncate font-medium">{track.title}</span>
                          <span className="hidden sm:inline text-[11px] opacity-75">• {track.artist}</span>
                        </span>
                        <span className="font-mono-label text-[10px] text-[#B6FF3B]">{track.duration}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Scannable Playlist QR Experience */}
              <div className="mt-5 flex items-center gap-4 rounded-2xl border border-white/15 bg-[#F5F7F3] p-4 text-[#090C0B]">
                <div className="shrink-0 rounded-xl bg-white p-2 shadow-sm">
                  <QRCodeSVG
                    value={profile.qrPayload}
                    size={84}
                    bgColor="#FFFFFF"
                    fgColor="#090C0B"
                    level="M"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="inline-flex items-center gap-1 font-mono-label text-[10px] font-bold text-[#0E7A35]">
                    <QrCode className="h-3 w-3" />
                    SCAN IN THE BOX
                  </div>
                  <div className="mt-0.5 font-display text-sm font-bold text-[#090C0B]">
                    Your next step has a soundtrack.
                  </div>
                  <p className="mt-1 text-[11px] leading-snug text-[#37423C]">
                    Scan QR to open the {matchedShoe.name} mix, or reserve this matched pair.
                  </p>
                  <button
                    type="button"
                    onClick={() => void handleCopyPayload()}
                    className="mt-2 inline-flex items-center gap-1 font-mono-label text-[10px] font-bold underline"
                  >
                    {copiedQrLink ? (
                      <>
                        <Check className="h-3 w-3 text-[#0E7A35]" /> Soundtrack URI copied
                      </>
                    ) : (
                      "Copy soundtrack link"
                    )}
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onAddToCart(matchedShoe, "UK 8")}
                className="mt-5 w-full rounded-full bg-[#B6FF3B] py-3.5 text-xs font-bold text-[#090C0B] transition hover:brightness-105 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]"
              >
                Add Matched Pair ({matchedShoe.name} — UK 8) to Drop Bag
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
