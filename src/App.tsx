import { useEffect, useState } from "react";
import { CollectionSection } from "./components/CollectionSection";
import { ConceptSection } from "./components/ConceptSection";
import { CartDrawer, CartItem } from "./components/CartDrawer";
import { ExperienceSection } from "./components/ExperienceSection";
import { FrequencySection } from "./components/FrequencySection";
import { HeroSection } from "./components/HeroSection";
import { BrandLogo, Navbar } from "./components/Navbar";
import { SNEAKER_COLLECTION, SneakerId, SneakerProduct } from "./data/pulseData";
import { rhythmSynth } from "./utils/audioSynth";

export function App() {
  const [activeMoodId, setActiveMoodId] = useState<SneakerId>("pulse-one");
  const [isPlaying, setIsPlaying] = useState(false);
  const [beatStep, setBeatStep] = useState(0);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const activeShoe = SNEAKER_COLLECTION.find((s) => s.id === activeMoodId) ?? SNEAKER_COLLECTION[0];

  useEffect(() => {
    return () => {
      rhythmSynth.stop();
    };
  }, []);

  const startSynthForMood = (id: SneakerId) => {
    const shoe = SNEAKER_COLLECTION.find((s) => s.id === id) ?? SNEAKER_COLLECTION[0];
    const started = rhythmSynth.start(shoe.bpm, id, (step) => setBeatStep(step));
    setIsPlaying(started);
  };

  const handleToggleAudio = () => {
    if (isPlaying) {
      rhythmSynth.stop();
      setIsPlaying(false);
    } else {
      startSynthForMood(activeMoodId);
    }
  };

  const handleSelectMood = (id: SneakerId) => {
    setActiveMoodId(id);
    if (isPlaying) {
      startSynthForMood(id);
    }
  };

  const handlePlayShoeTempo = (product: SneakerProduct) => {
    if (isPlaying && activeMoodId === product.id) {
      rhythmSynth.stop();
      setIsPlaying(false);
      return;
    }
    setActiveMoodId(product.id);
    startSynthForMood(product.id);
  };

  const handleAddToCart = (product: SneakerProduct, size: string) => {
    setCartItems((prev) => {
      const existing = prev.find((i) => i.product.id === product.id && i.size === size);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id && i.size === size ? { ...i, quantity: i.quantity + 1 } : i,
        );
      }
      return [...prev, { product, size, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const handleUpdateQty = (productId: string, size: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (productId: string, size: string) => {
    setCartItems((prev) => prev.filter((item) => !(item.product.id === productId && item.size === size)));
  };

  const cartCount = cartItems.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <div className="min-h-screen bg-[#090C0B] text-[#F5F7F3]">
      <Navbar
        cartCount={cartCount}
        isPlaying={isPlaying}
        activeBpm={activeShoe.bpm}
        onToggleAudio={handleToggleAudio}
        onOpenCart={() => setCartOpen(true)}
      />

      <main>
        <HeroSection
          activeMoodId={activeMoodId}
          isPlaying={isPlaying}
          beatStep={beatStep}
          onSelectMood={handleSelectMood}
          onToggleAudio={handleToggleAudio}
        />

        <ConceptSection />

        <CollectionSection
          onAddToCart={handleAddToCart}
          onPlayShoeTempo={handlePlayShoeTempo}
        />

        <FrequencySection
          activeMoodId={activeMoodId}
          isPlaying={isPlaying}
          onSelectMood={handleSelectMood}
          onToggleAudioForShoe={handlePlayShoeTempo}
          onAddToCart={handleAddToCart}
        />

        <ExperienceSection activeBpm={activeShoe.bpm} />

        {/* Manifesto Closing Band */}
        <section className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#0F1E15] via-[#090C0B] to-[#090C0B] py-16 sm:py-22">
          <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
            <div className="font-mono-label text-xs uppercase tracking-[0.22em] text-[#1DB954]">
              Brand Manifesto
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold leading-tight text-[#F5F7F3] sm:text-5xl">
              EVERY STEP HAS A SOUNDTRACK.
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-relaxed text-[#9DA79F] sm:text-base">
              Music is more than something we hear. It is something we feel, live, and carry with us. Spotify PULSE brings the energy of music into everyday movement—turning personal sound into personal style. Different beats. Different journeys. One universal language.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <a
                href="#collection"
                className="rounded-full bg-[#1DB954] px-6 py-3 text-xs font-bold text-[#090C0B] transition hover:bg-[#25d364]"
              >
                Explore Sneakers
              </a>
              <a
                href="#frequency"
                className="rounded-full border border-white/20 px-6 py-3 text-xs font-semibold text-[#F5F7F3] hover:border-[#B6FF3B] hover:text-[#B6FF3B]"
              >
                Launch Frequency Matcher
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-[#070908] py-10">
        <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 px-4 sm:flex-row sm:items-center sm:px-6 lg:px-8">
          <div>
            <BrandLogo />
            <p className="mt-3 max-w-md text-xs leading-relaxed text-[#9DA79F]">
              SPOTIFY PULSE — Wear Your Rhythm. Independent student web &amp; brand extension concept designed and built by Shubham Singh (B.Tech CSE, Lovely Professional University, 2026).
            </p>
          </div>
          <div className="flex flex-wrap gap-5 text-xs text-[#9DA79F]">
            <a href="#concept" className="hover:text-[#1DB954]">Concept</a>
            <a href="#collection" className="hover:text-[#1DB954]">Collection</a>
            <a href="#frequency" className="hover:text-[#1DB954]">Find Your Frequency</a>
            <a href="#unboxing" className="hover:text-[#1DB954]">Unboxing</a>
            <a href="#listening-room" className="hover:text-[#1DB954]">Listening Room</a>
          </div>
        </div>
      </footer>

      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />
    </div>
  );
}

export default App;
