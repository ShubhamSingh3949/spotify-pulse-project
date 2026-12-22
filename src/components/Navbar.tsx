import React, { useState } from "react";
import { Menu, ShoppingBag, Volume2, VolumeX, X } from "lucide-react";

interface NavbarProps {
  cartCount: number;
  isPlaying: boolean;
  activeBpm: number;
  onToggleAudio: () => void;
  onOpenCart: () => void;
}

const NAV_LINKS = [
  { label: "Concept", href: "#concept" },
  { label: "Collection", href: "#collection" },
  { label: "Find Your Frequency", href: "#frequency" },
  { label: "Unboxing", href: "#unboxing" },
  { label: "Listening Room", href: "#listening-room" },
];

export const BrandLogo: React.FC<{ compact?: boolean }> = ({ compact = false }) => (
  <span className="inline-flex items-center gap-2.5">
    <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-[#1DB954] text-[#090C0B] shadow-[0_0_24px_rgba(29,185,84,0.45)]">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" aria-hidden="true">
        <path d="M5.5 8.5C9.5 7.2 14.8 7.5 18.5 9.6" stroke="#090C0B" strokeWidth="2.3" strokeLinecap="round" />
        <path d="M6.8 12.2C10.1 11.2 14.3 11.4 17.2 13.1" stroke="#090C0B" strokeWidth="2.1" strokeLinecap="round" />
        <path d="M8.1 15.8C10.7 15.1 13.6 15.3 15.8 16.5" stroke="#090C0B" strokeWidth="1.9" strokeLinecap="round" />
      </svg>
    </span>
    <span className="flex flex-col leading-none">
      <span className="font-mono-label text-[10px] tracking-[0.22em] text-[#9DA79F]">SPOTIFY</span>
      <span className="font-display text-lg font-bold tracking-tight text-[#F5F7F3]">
        {compact ? "P" : "PULSE"}
      </span>
    </span>
  </span>
);

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  isPlaying,
  activeBpm,
  onToggleAudio,
  onOpenCart,
}) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#090C0B]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]"
          aria-label="Spotify PULSE Home"
        >
          <BrandLogo />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-[#9DA79F] transition-colors hover:text-[#F5F7F3] focus:outline-none focus-visible:text-[#1DB954]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleAudio}
            aria-pressed={isPlaying}
            className={`inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-medium transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954] ${
              isPlaying
                ? "border-[#1DB954] bg-[#1DB954]/15 text-[#B6FF3B]"
                : "border-white/15 bg-white/5 text-[#F5F7F3] hover:border-white/30"
            }`}
          >
            {isPlaying ? <Volume2 className="h-3.5 w-3.5 text-[#1DB954]" /> : <VolumeX className="h-3.5 w-3.5 text-[#9DA79F]" />}
            <span className="hidden sm:inline font-mono-label">
              {isPlaying ? `LIVE ${activeBpm} BPM` : "SOUND ON"}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open drop bag (${cartCount} items)`}
            className="relative inline-flex items-center gap-2 rounded-full bg-[#1DB954] px-4 py-2 text-xs font-bold text-[#090C0B] transition hover:bg-[#25d364] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF3B]"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Drop Bag</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#090C0B] px-1.5 font-mono-label text-[11px] text-[#B6FF3B]">
              {cartCount}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#F5F7F3] lg:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954]"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          className="border-t border-white/10 bg-[#0D110F] px-4 py-4 lg:hidden"
          aria-label="Mobile navigation"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#F5F7F3] hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
};
