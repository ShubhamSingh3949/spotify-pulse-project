import React, { useState } from "react";
import { Check, Eye, Music2, ShoppingBag, X } from "lucide-react";
import { SNEAKER_COLLECTION, SneakerProduct } from "../data/pulseData";

interface CollectionSectionProps {
  onAddToCart: (product: SneakerProduct, size: string) => void;
  onPlayShoeTempo: (product: SneakerProduct) => void;
}

const CATEGORIES: Array<"All" | SneakerProduct["category"]> = [
  "All",
  "Everyday",
  "Athletic",
  "Night Mode",
];

export const CollectionSection: React.FC<CollectionSectionProps> = ({
  onAddToCart,
  onPlayShoeTempo,
}) => {
  const [filter, setFilter] = useState<"All" | SneakerProduct["category"]>("All");
  const [selectedSizes, setSelectedSizes] = useState<Record<string, string>>({
    "pulse-one": "UK 8",
    "pulse-flow": "UK 8",
    "pulse-afterhours": "UK 9",
  });
  const [quickViewProduct, setQuickViewProduct] = useState<SneakerProduct | null>(null);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const visibleProducts =
    filter === "All"
      ? SNEAKER_COLLECTION
      : SNEAKER_COLLECTION.filter((item) => item.category === filter);

  const handleAdd = (shoe: SneakerProduct) => {
    const size = selectedSizes[shoe.id] ?? shoe.sizesUk[2];
    onAddToCart(shoe, size);
    setJustAddedId(shoe.id);
    window.setTimeout(() => setJustAddedId(null), 1500);
  };

  return (
    <section id="collection" className="scroll-mt-20 border-b border-white/10 bg-[#0C100E] py-16 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="font-mono-label text-xs uppercase tracking-[0.2em] text-[#1DB954]">
              02 / Product Collection
            </div>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#F5F7F3] sm:text-4xl">
              Three expressions of one identity.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[#9DA79F] sm:text-base">
              A considered launch range tuned for everyday studio wear, kinetic velocity, and after-dark reflective visibility.
            </p>
          </div>

          <div
            className="inline-flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-[#090C0B] p-1.5"
            role="tablist"
            aria-label="Filter sneaker collection"
          >
            {CATEGORIES.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(cat)}
                  className={`rounded-xl px-4 py-2 text-xs font-semibold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954] ${
                    active
                      ? "bg-[#1DB954] text-[#090C0B]"
                      : "text-[#9DA79F] hover:text-[#F5F7F3]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {visibleProducts.map((shoe) => {
            const activeSize = selectedSizes[shoe.id] ?? "UK 8";
            const added = justAddedId === shoe.id;

            return (
              <article
                key={shoe.id}
                className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#090C0B] p-6 transition hover:border-[#1DB954]/50"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 font-mono-label text-[10px] uppercase tracking-[0.14em] text-[#B6FF3B]">
                      {shoe.category}
                    </span>
                    <button
                      type="button"
                      onClick={() => onPlayShoeTempo(shoe)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#1DB954]/40 bg-[#1DB954]/10 px-2.5 py-1 font-mono-label text-[10px] text-[#1DB954] transition hover:bg-[#1DB954]/20"
                    >
                      <Music2 className="h-3 w-3" />
                      {shoe.bpm} BPM
                    </button>
                  </div>

                  {/* Studio Sneaker Showcase Photo */}
                  <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#090C0B]">
                    <img
                      src={shoe.imagePath}
                      alt={`${shoe.name} — ${shoe.colorway} studio sneaker photography`}
                      className="aspect-[16/10] w-full object-cover object-center transition duration-500 hover:scale-105"
                    />
                  </div>

                  <div className="mt-5 flex items-baseline justify-between gap-3">
                    <div>
                      <h3 className="font-display text-2xl font-bold text-[#F5F7F3]">{shoe.name}</h3>
                      <div className="font-mono-label text-xs text-[#1DB954]">{shoe.subtitle}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-display text-xl font-bold text-[#F5F7F3]">
                        ₹{shoe.priceInr.toLocaleString("en-IN")}
                      </div>
                      <div className="text-[11px] text-[#9DA79F]">(${shoe.priceUsd} USD)</div>
                    </div>
                  </div>

                  <div className="mt-2 font-mono-label text-[11px] text-[#9DA79F]">
                    Colorway: <span className="text-[#F5F7F3]">{shoe.colorway}</span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#9DA79F]">{shoe.description}</p>
                </div>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <div className="flex items-center justify-between text-xs text-[#9DA79F]">
                    <span>Select Size (UK)</span>
                    <button
                      type="button"
                      onClick={() => setQuickViewProduct(shoe)}
                      className="inline-flex items-center gap-1 font-medium text-[#1DB954] hover:underline"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      Specs &amp; Soundtrack
                    </button>
                  </div>

                  <div className="mt-2.5 grid grid-cols-6 gap-1.5">
                    {shoe.sizesUk.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => setSelectedSizes((prev) => ({ ...prev, [shoe.id]: sz }))}
                        className={`rounded-lg border py-1.5 font-mono-label text-[10px] transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1DB954] ${
                          activeSize === sz
                            ? "border-[#1DB954] bg-[#1DB954] font-bold text-[#090C0B]"
                            : "border-white/10 bg-white/[0.03] text-[#9DA79F] hover:border-white/25 hover:text-[#F5F7F3]"
                        }`}
                      >
                        {sz.replace("UK ", "")}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleAdd(shoe)}
                    className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full py-3 text-xs font-bold transition focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF3B] ${
                      added
                        ? "bg-[#B6FF3B] text-[#090C0B]"
                        : "bg-[#1DB954] text-[#090C0B] hover:bg-[#25d364]"
                    }`}
                  >
                    {added ? <Check className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
                    {added ? `Added ${shoe.name} (${activeSize})` : `Add ${shoe.name} to Drop Bag`}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Product Specification Quick-View Modal */}
      {quickViewProduct && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="quickview-title"
        >
          <div className="relative w-full max-w-2xl rounded-3xl border border-white/15 bg-[#0D1210] p-6 sm:p-8 shadow-2xl">
            <button
              type="button"
              onClick={() => setQuickViewProduct(null)}
              aria-label="Close product specification dialog"
              className="absolute right-5 top-5 rounded-full border border-white/15 bg-white/5 p-2 text-[#F5F7F3] hover:bg-white/10"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="font-mono-label text-xs text-[#1DB954]">
              {quickViewProduct.subtitle} • {quickViewProduct.colorway}
            </div>
            <h3 id="quickview-title" className="mt-1 font-display text-2xl font-bold text-[#F5F7F3]">
              {quickViewProduct.name}
            </h3>

            <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#090C0B]">
              <img
                src={quickViewProduct.imagePath}
                alt={`${quickViewProduct.name} studio sneaker photography`}
                className="aspect-[16/9] w-full object-cover object-center"
              />
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              <div className="rounded-xl border border-white/10 bg-[#090C0B] p-3.5">
                <div className="font-mono-label text-[10px] text-[#B6FF3B]">UPPER CONSTRUCTION</div>
                <div className="mt-1 text-xs text-[#F5F7F3]">{quickViewProduct.specs.upper}</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#090C0B] p-3.5">
                <div className="font-mono-label text-[10px] text-[#B6FF3B]">CUSHIONING ENGINE</div>
                <div className="mt-1 text-xs text-[#F5F7F3]">{quickViewProduct.specs.cushioning}</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#090C0B] p-3.5">
                <div className="font-mono-label text-[10px] text-[#B6FF3B]">SIGNATURE HARDWARE</div>
                <div className="mt-1 text-xs text-[#F5F7F3]">{quickViewProduct.specs.signature}</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-[#090C0B] p-3.5">
                <div className="font-mono-label text-[10px] text-[#B6FF3B]">SOUNDTRACK + WEIGHT</div>
                <div className="mt-1 text-xs text-[#F5F7F3]">
                  {quickViewProduct.playlistName} ({quickViewProduct.bpm} BPM) • {quickViewProduct.specs.weight}
                </div>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => onPlayShoeTempo(quickViewProduct)}
                className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-semibold text-[#F5F7F3] hover:border-[#1DB954]"
              >
                Preview {quickViewProduct.bpm} BPM Groove
              </button>
              <button
                type="button"
                onClick={() => {
                  handleAdd(quickViewProduct);
                  setQuickViewProduct(null);
                }}
                className="rounded-full bg-[#1DB954] px-6 py-2.5 text-xs font-bold text-[#090C0B] hover:bg-[#25d364]"
              >
                Reserve in Drop Bag — ₹{quickViewProduct.priceInr.toLocaleString("en-IN")}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
