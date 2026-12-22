import React, { useState } from "react";
import { CalendarCheck2, Check, MapPin, PackageCheck, QrCode, Radio } from "lucide-react";
import { BOX_ITEMS, LISTENING_ROOM_PRINCIPLES } from "../data/pulseData";

interface ExperienceSectionProps {
  activeBpm: number;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ activeBpm }) => {
  const [selectedBoxIdx, setSelectedBoxIdx] = useState(0);
  const [selectedCity, setSelectedCity] = useState("Bengaluru — Indiranagar");
  const [slotTime, setSlotTime] = useState("18:30 IST");
  const [guestName, setGuestName] = useState("");
  const [bookedPass, setBookedPass] = useState<string | null>(null);

  const activeBox = BOX_ITEMS[selectedBoxIdx] ?? BOX_ITEMS[0];

  const handleBookSlot = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = guestName.trim() || "Guest Listener";
    setBookedPass(`PULSE-${selectedCity.slice(0, 3).toUpperCase()}-${slotTime.replace(":", "").slice(0, 4)} • ${cleaned}`);
  };

  return (
    <>
      {/* 04 / Packaging & Unboxing Experience */}
      <section id="unboxing" className="scroll-mt-20 border-b border-white/10 bg-[#0D110F] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#1DB954]">
                04 / Packaging &amp; Merch Ritual
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#F5F7F3] sm:text-4xl">
                The unboxing is part of the experience.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9DA79F] sm:text-base">
                A minimal, reusable packaging system that transforms the very first product moment into a playlist discovery ritual.
              </p>

              {/* Editorial Shoebox Card */}
              <div className="mt-7 rounded-3xl border border-white/15 bg-gradient-to-br from-[#141A17] to-[#090C0B] p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono-label text-[10px] tracking-[0.2em] text-[#B6FF3B]">
                    SPOTIFY PULSE EDITION
                  </span>
                  <PackageCheck className="h-5 w-5 text-[#1DB954]" />
                </div>
                <div className="mt-5 font-display text-2xl font-bold text-[#F5F7F3]">
                  YOUR NEXT STEP HAS A SOUNDTRACK.
                </div>
                <p className="mt-2 text-xs text-[#9DA79F]">
                  Active Layer:{" "}
                  <strong className="text-[#F5F7F3]">
                    {activeBox.num} {activeBox.title}
                  </strong>{" "}
                  — {activeBox.detail}
                </p>

                <div className="mt-5 flex items-center gap-3 rounded-2xl border border-[#1DB954]/30 bg-[#090C0B] px-4 py-3">
                  <QrCode className="h-7 w-7 shrink-0 text-[#1DB954]" />
                  <div>
                    <div className="font-mono-label text-[10px] text-[#1DB954]">IN THE BOX // QR CARD</div>
                    <div className="text-xs font-medium text-[#F5F7F3]">
                      Scan inside lid to claim your silhouette’s dynamic Spotify playlist.
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-3.5 sm:grid-cols-2 lg:col-span-7">
              {BOX_ITEMS.map((item, idx) => {
                const selected = idx === selectedBoxIdx;
                return (
                  <button
                    key={item.num}
                    type="button"
                    onClick={() => setSelectedBoxIdx(idx)}
                    className={`rounded-2xl border p-5 text-left transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954] ${
                      selected
                        ? "border-[#1DB954] bg-[#1DB954]/12"
                        : "border-white/10 bg-[#090C0B] hover:border-white/25"
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono-label text-xs font-bold text-[#1DB954]">{item.num}</span>
                      <span className="rounded-full bg-white/5 px-2.5 py-0.5 font-mono-label text-[10px] text-[#B6FF3B]">
                        {item.tag}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-lg font-bold text-[#F5F7F3]">{item.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#9DA79F]">{item.detail}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 05 / Listening Room Pop-Up Environment + Slot Booking */}
      <section id="listening-room" className="scroll-mt-20 border-b border-white/10 bg-[#090C0B] py-16 sm:py-22">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <div className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#1DB954]">
                05 / Retail Listening Room Pop-Up
              </div>
              <h2 className="mt-2 font-display text-3xl font-bold text-[#F5F7F3] sm:text-4xl">
                A retail space that feels like a listening room.
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9DA79F] sm:text-base">
                The store is an experience—not just a display. Every fitting bench connects sneaker sizing directly with curated listening headphones.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 font-mono-label text-xs text-[#B6FF3B]">
              <MapPin className="h-4 w-4 text-[#1DB954]" />
              <span>POP-UP TOUR: BENGALURU • MUMBAI • DELHI NCR</span>
            </div>
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-7">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#070908] p-4 sm:p-5">
                <div className="relative overflow-hidden rounded-xl">
                  <img
                    src="/images/listening-room.jpg"
                    alt="Spotify PULSE Listening Room pop-up interior with matte black acoustic slats, glowing Signal Green soundwave wall, sneaker pedestals, and listening headphones"
                    className="aspect-[16/9] w-full object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#070908]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#090C0B]/85 px-3 py-1 font-mono-label text-[11px] text-[#1DB954] backdrop-blur">
                      <Radio className="h-3.5 w-3.5" />
                      SPOTIFY PULSE // POP-UP LISTENING ROOM
                    </span>
                    <span className="rounded-full bg-[#090C0B]/85 px-3 py-1 font-mono-label text-[11px] text-[#B6FF3B] backdrop-blur">
                      LIVE ACOUSTIC TUNING: {activeBpm} BPM
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {LISTENING_ROOM_PRINCIPLES.map((p) => (
                  <div key={p.num} className="rounded-2xl border border-white/10 bg-[#101513] p-4">
                    <div className="font-mono-label text-[10px] text-[#1DB954]">{p.num}</div>
                    <div className="mt-1 text-xs font-bold text-[#F5F7F3]">{p.title}</div>
                    <p className="mt-1 text-[11px] leading-relaxed text-[#9DA79F]">{p.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Listening Booth Booking */}
            <div className="rounded-3xl border border-white/15 bg-[#101513] p-6 sm:p-7 lg:col-span-5">
              <div className="flex items-center gap-2 font-mono-label text-xs text-[#1DB954]">
                <CalendarCheck2 className="h-4 w-4" />
                <span>BOOK A LAUNCH-DAY LISTENING BOOTH</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold text-[#F5F7F3]">
                Reserve Fitting + Audio Pass
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#9DA79F]">
                Select a pop-up city and listening slot to receive an instant QR fitting pass for trying PULSE ONE, FLOW, or AFTERHOURS with open-back studio sound.
              </p>

              <form onSubmit={handleBookSlot} className="mt-5 space-y-4">
                <div>
                  <label htmlFor="booth-city" className="block font-mono-label text-[11px] text-[#9DA79F]">
                    POP-UP CITY
                  </label>
                  <select
                    id="booth-city"
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090C0B] px-3.5 py-2.5 text-sm text-[#F5F7F3] focus:border-[#1DB954] focus:outline-none"
                  >
                    <option>Bengaluru — Indiranagar</option>
                    <option>Mumbai — Bandra West</option>
                    <option>Delhi NCR — Mehrauli Studio</option>
                  </select>
                </div>

                <div>
                  <span className="block font-mono-label text-[11px] text-[#9DA79F]">TIME SLOT</span>
                  <div className="mt-1.5 grid grid-cols-3 gap-2">
                    {["16:00 IST", "18:30 IST", "20:30 IST"].map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => setSlotTime(slot)}
                        className={`rounded-xl border py-2 font-mono-label text-xs transition ${
                          slotTime === slot
                            ? "border-[#1DB954] bg-[#1DB954]/20 font-bold text-[#B6FF3B]"
                            : "border-white/10 bg-[#090C0B] text-[#9DA79F] hover:border-white/25"
                        }`}
                      >
                        {slot}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label htmlFor="guest-name" className="block font-mono-label text-[11px] text-[#9DA79F]">
                    YOUR NAME
                  </label>
                  <input
                    id="guest-name"
                    type="text"
                    value={guestName}
                    onChange={(e) => setGuestName(e.target.value)}
                    placeholder="e.g. Shubham Singh"
                    className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#090C0B] px-3.5 py-2.5 text-sm text-[#F5F7F3] placeholder:text-[#9DA79F]/50 focus:border-[#1DB954] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-full bg-[#1DB954] py-3 text-xs font-bold text-[#090C0B] transition hover:bg-[#25d364]"
                >
                  Confirm Listening Station Pass
                </button>
              </form>

              {bookedPass && (
                <div
                  role="status"
                  className="mt-5 rounded-2xl border border-[#1DB954]/50 bg-[#1DB954]/10 p-4 text-xs"
                >
                  <div className="flex items-center gap-2 font-bold text-[#B6FF3B]">
                    <Check className="h-4 w-4 text-[#1DB954]" />
                    <span>Listening Booth Pass Issued</span>
                  </div>
                  <div className="mt-1 font-mono-label text-[11px] text-[#F5F7F3]">{bookedPass}</div>
                  <div className="mt-1 text-[#9DA79F]">
                    Station prepared at {selectedCity} • Soundcheck {slotTime}.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
