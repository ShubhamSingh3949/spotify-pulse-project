export type SneakerId = "pulse-one" | "pulse-flow" | "pulse-afterhours";

export interface SneakerProduct {
  id: SneakerId;
  imagePath: string;
  name: string;
  subtitle: string;
  category: "Everyday" | "Athletic" | "Night Mode";
  colorway: string;
  priceInr: number;
  priceUsd: number;
  bpm: number;
  frequencyTag: string;
  description: string;
  accentHex: string;
  secondaryHex: string;
  upperHex: string;
  soleHex: string;
  playlistName: string;
  playlistVibe: string;
  specs: {
    upper: string;
    cushioning: string;
    signature: string;
    weight: string;
  };
  sizesUk: string[];
}

export interface PaletteToken {
  name: string;
  hex: string;
  role: string;
  textDark?: boolean;
}

export interface HotspotDetail {
  id: string;
  index: string;
  title: string;
  zone: string;
  detail: string;
  xPercent: number;
  yPercent: number;
}

export interface BoxItem {
  num: string;
  title: string;
  detail: string;
  tag: string;
}

export interface PlaylistTrack {
  title: string;
  artist: string;
  duration: string;
  bpm: number;
}

export interface FrequencyProfile {
  id: SneakerId;
  label: string;
  frequencyRange: string;
  headline: string;
  summary: string;
  playlistTitle: string;
  curator: string;
  bpm: number;
  qrPayload: string;
  tracks: PlaylistTrack[];
}

export const BRAND_PALETTE: PaletteToken[] = [
  { name: "SIGNAL GREEN", hex: "#1DB954", role: "Primary brand recognition, CTAs & live audio cues", textDark: true },
  { name: "NIGHT BLACK", hex: "#090C0B", role: "Core editorial dark canvas & matte hardware", textDark: false },
  { name: "ELECTRIC LIME", hex: "#B6FF3B", role: "Athletic velocity accents & kinetic highlights", textDark: true },
  { name: "SOFT WHITE", hex: "#F5F7F3", role: "High-contrast typography & Pulse Flow upper", textDark: true },
  { name: "AUDIO GREY", hex: "#9DA79F", role: "Metadata captions, grid rules & secondary UI", textDark: true },
];

export const SNEAKER_COLLECTION: SneakerProduct[] = [
  {
    id: "pulse-one",
    imagePath: "/images/pulse-one.jpg",
    name: "PULSE ONE",
    subtitle: "EVERYDAY RHYTHM",
    category: "Everyday",
    colorway: "Black / Signal Green",
    priceInr: 11499,
    priceUsd: 139,
    bpm: 104,
    frequencyTag: "64 Hz – 180 Hz • Warm Low-End",
    description:
      "Versatile comfort with a clean, understated profile. Engineered matte knit meets embossed Signal Green soundwave channels built for daily studio-to-street commutes.",
    accentHex: "#1DB954",
    secondaryHex: "#163022",
    upperHex: "#181C1A",
    soleHex: "#D7DDD8",
    playlistName: "Everyday Rhythm 01",
    playlistVibe: "Neo-soul grooves, crisp boom-bap, afternoon focus",
    specs: {
      upper: "Breathable recycled matte knit & nubuck heel saddle",
      cushioning: "Dual-density acoustic foam tuned for 12-hour wear",
      signature: "Signal Green soundwave midsole groove & 'P' heel tab",
      weight: "294 g (UK 8)",
    },
    sizesUk: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
  },
  {
    id: "pulse-flow",
    imagePath: "/images/pulse-flow.jpg",
    name: "PULSE FLOW",
    subtitle: "MOVE FREELY",
    category: "Athletic",
    colorway: "Soft White / Electric Lime",
    priceInr: 12999,
    priceUsd: 155,
    bpm: 128,
    frequencyTag: "120 Hz – 420 Hz • Kinetic Tempo",
    description:
      "Lightweight energy with a brighter, more athletic attitude. Translucent Electric Lime propulsion pods and open-weave Soft White mesh match brisk city runs and uptempo sets.",
    accentHex: "#B6FF3B",
    secondaryHex: "#E3E9E2",
    upperHex: "#F1F5EF",
    soleHex: "#D9E2D5",
    playlistName: "Move Freely Tempo 128",
    playlistVibe: "House euphoria, kinetic breakbeats, sunlit tempo runs",
    specs: {
      upper: "Featherweight Soft White mono-mesh with ventilated quarter ribs",
      cushioning: "Nitrogen-infused Electric Lime energy-return midsole",
      signature: "Dual-tone Electric Lime lace tips & translucent pod window",
      weight: "248 g (UK 8)",
    },
    sizesUk: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
  },
  {
    id: "pulse-afterhours",
    imagePath: "/images/pulse-afterhours.jpg",
    name: "PULSE AFTERHOURS",
    subtitle: "NIGHT MODE",
    category: "Night Mode",
    colorway: "Graphite / Reflective Green",
    priceInr: 14499,
    priceUsd: 175,
    bpm: 140,
    frequencyTag: "38 Hz – 95 Hz • Sub-Bass Architecture",
    description:
      "A darker streetwear expression with reflective details. Sculpted obsidian overlays conceal 3M reflective Signal Green piping that ignites under midnight streetlamps and club strobes.",
    accentHex: "#1DB954",
    secondaryHex: "#202A26",
    upperHex: "#121514",
    soleHex: "#2B322F",
    playlistName: "Afterhours Mode 140",
    playlistVibe: "Deep darkwave synth, UK garage, 2 AM warehouse sub-bass",
    specs: {
      upper: "Ballistic graphite ripstop with 3M reflective Signal Green piping",
      cushioning: "Sculpted smoked-traction platform with torsion stabilizer",
      signature: "Reflective soundwave cage & glow-edged outsole lug geometry",
      weight: "326 g (UK 8)",
    },
    sizesUk: ["UK 6", "UK 7", "UK 8", "UK 9", "UK 10", "UK 11"],
  },
];

export const HOTSPOT_DETAILS: HotspotDetail[] = [
  {
    id: "tongue",
    index: "01",
    title: "TONGUE LABEL",
    zone: "NFC + Audio Mark",
    detail: "Compact Signal Green Spotify audio-wave badge woven cleanly into the gusseted tongue—paired with an embedded NFC tap zone for instant playlist launch.",
    xPercent: 41,
    yPercent: 34,
  },
  {
    id: "heel",
    index: "02",
    title: "HEEL COUNTER",
    zone: "PULSE 'P' Wordmark",
    detail: "Tactile TPU heel clip etched with the standalone 'P' PULSE mark for instant street-level silhouette recognition without loud oversized branding.",
    xPercent: 21,
    yPercent: 52,
  },
  {
    id: "insole",
    index: "03",
    title: "IN-SOLE MESSAGE",
    zone: "Private Mantra",
    detail: "Hidden typography molded inside the acoustic cork-foam footbed reading 'MOVE TO YOUR OWN BEAT'—a private ritual every time you lace up.",
    xPercent: 48,
    yPercent: 58,
  },
  {
    id: "midsole",
    index: "04",
    title: "WAVEFORM MIDSOLE",
    zone: "Tactile Equalizer",
    detail: "Micro-milled harmonic wave ribs cut along the heel-to-forefoot rocker, translating sound frequency bars into functional flex geometry.",
    xPercent: 64,
    yPercent: 74,
  },
];

export const BOX_ITEMS: BoxItem[] = [
  {
    num: "01",
    title: "Recycled rigid shoebox",
    detail: "100% post-consumer matte charcoal drawer box debossed with waveform relief.",
    tag: "Sustainable Hardware",
  },
  {
    num: "02",
    title: "Waveform tissue paper",
    detail: "Soy-ink acoustic spectrum print wrapping each pair like a limited vinyl pressing.",
    tag: "Visual Ritual",
  },
  {
    num: "03",
    title: "Playlist QR card",
    detail: "Thick foil-stamped liner note card unlocking your silhouette's live curated soundtrack.",
    tag: "Soundtrack Unlock",
  },
  {
    num: "04",
    title: "Extra green laces",
    detail: "Secondary waxed Signal Green / Electric Lime flat-weave lace set for mood swaps.",
    tag: "Custom Styling",
  },
  {
    num: "05",
    title: "PULSE crew socks",
    detail: "Combed organic cotton ribbed crew socks with tonal soundwave ankle cuff.",
    tag: "Launch Pack",
  },
  {
    num: "06",
    title: "Care + fit guide",
    detail: "Illustrated material care manual & half-size acoustic insole tuning guide.",
    tag: "Longevity",
  },
];

export const LISTENING_ROOM_PRINCIPLES = [
  { num: "01", title: "Matte black architecture", desc: "Sound-dampened acoustic slat walls eliminate mall glare so product silhouettes breathe." },
  { num: "02", title: "Green illuminated wayfinding", desc: "Subtle #1DB954 floor-level light strips guide visitors seamlessly from discovery to fitting." },
  { num: "03", title: "Soundwave wall installation", desc: "Kinetic LED frequency bars react in real time to whichever sneaker visitors pick up." },
  { num: "04", title: "Listening + fitting stations", desc: "Pair studio-grade open-back headphones with cushioned try-on benches tuned to tempo." },
  { num: "05", title: "Playlist discovery via QR", desc: "Every pedestal integrates a physical QR card to save the shoe's soundtrack straight to mobile." },
];

export const FREQUENCY_PROFILES: Record<SneakerId, FrequencyProfile> = {
  "pulse-one": {
    id: "pulse-one",
    label: "Warm Analog Groove",
    frequencyRange: "104 BPM • Everyday Rhythm",
    headline: "Your frequency matches PULSE ONE",
    summary:
      "Balanced, grounded, and endlessly wearable—you gravitate toward rich soul hooks, clean silhouettes, and effortless transitions from morning coffee to late studio sessions.",
    playlistTitle: "Spotify PULSE // Everyday Rhythm 104",
    curator: "Curated for PULSE ONE",
    bpm: 104,
    qrPayload: "https://open.spotify.com/search/Everyday%20Rhythm%20Spotify%20PULSE%20104BPM",
    tracks: [
      { title: "Signal in the Static", artist: "Kairo & The Keys", duration: "3:24", bpm: 102 },
      { title: "Concrete Velvet", artist: "Nia Solis", duration: "2:58", bpm: 104 },
      { title: "Greenline Express", artist: "Mekhi Vance", duration: "3:41", bpm: 106 },
    ],
  },
  "pulse-flow": {
    id: "pulse-flow",
    label: "Kinetic Tempo Uplift",
    frequencyRange: "128 BPM • Move Freely",
    headline: "Your frequency matches PULSE FLOW",
    summary:
      "High-energy, bright, and relentlessly forward—you thrive on crisp snare snaps, sunlit tempo builds, and featherlight momentum across city streets.",
    playlistTitle: "Spotify PULSE // Move Freely 128",
    curator: "Curated for PULSE FLOW",
    bpm: 128,
    qrPayload: "https://open.spotify.com/search/Move%20Freely%20Spotify%20PULSE%20128BPM",
    tracks: [
      { title: "Limewire Sunrise", artist: "Ayla Brooks", duration: "3:12", bpm: 126 },
      { title: "Stride Without Gravity", artist: "Tempo Club", duration: "3:48", bpm: 128 },
      { title: "4AM Aero", artist: "Soren & Kira", duration: "3:05", bpm: 130 },
    ],
  },
  "pulse-afterhours": {
    id: "pulse-afterhours",
    label: "Nocturnal Sub-Bass Pulse",
    frequencyRange: "140 BPM • Night Mode",
    headline: "Your frequency matches PULSE AFTERHOURS",
    summary:
      "Magnetic, sharp, and atmospheric—you come alive after dusk under sodium streetlights, driven by deep basslines and architectural silhouettes.",
    playlistTitle: "Spotify PULSE // Afterhours Mode 140",
    curator: "Curated for PULSE AFTERHOURS",
    bpm: 140,
    qrPayload: "https://open.spotify.com/search/Afterhours%20Mode%20Spotify%20PULSE%20140BPM",
    tracks: [
      { title: "Reflective Asphalt", artist: "Nocturne 09", duration: "4:02", bpm: 138 },
      { title: "Obsidian Reverb", artist: "Vesper Unit", duration: "3:36", bpm: 140 },
      { title: "Signal Under Neon", artist: "Zayn K & ECHO", duration: "3:51", bpm: 142 },
    ],
  },
};

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: {
    label: string;
    detail: string;
    target: SneakerId;
  }[];
}

export const FREQUENCY_QUIZ: QuizQuestion[] = [
  {
    id: "tempo",
    prompt: "01 / When does your soundtrack peak?",
    options: [
      { label: "Golden Hour & Studio Focus", detail: "Steady 100–110 BPM groove all day", target: "pulse-one" },
      { label: "Early Morning City Sprint", detail: "125–132 BPM kinetic cardio energy", target: "pulse-flow" },
      { label: "Midnight & After-Hours Transit", detail: "138–145 BPM nocturnal bass drive", target: "pulse-afterhours" },
    ],
  },
  {
    id: "silhouette",
    prompt: "02 / Which material language feels like you?",
    options: [
      { label: "Matte Knit + Clean Subtle Contrast", detail: "Understated timeless everyday profile", target: "pulse-one" },
      { label: "Soft White Mesh + Electric Lime", detail: "Airy breathable athletic velocity", target: "pulse-flow" },
      { label: "Dark Ripstop + 3M Reflective Green", detail: "Stealth architectural night presence", target: "pulse-afterhours" },
    ],
  },
  {
    id: "ritual",
    prompt: "03 / What turns a walk into movement?",
    options: [
      { label: "Warm baseline chords & crisp drums", detail: "Neo-soul, lo-fi beats & indie grooves", target: "pulse-one" },
      { label: "Euphoric builds & fast percussion", detail: "House, UK breakbeat & uplifting synths", target: "pulse-flow" },
      { label: "Deep sub-bass & cavernous reverb", detail: "Dark electronic, grime & nightwave", target: "pulse-afterhours" },
    ],
  },
];
