export type EngineeringProject = {
  slug: "expo-audio" | "liquidity-monitoring";
  title: string;
  category: string;
  excerpt: string;
  color: string;
  thumbnail: null;
  source: string;
  sourceLabel: string;
  question: string;
  decision: string;
  stack: string[];
};

export const engineering: EngineeringProject[] = [
  {
    slug: "expo-audio",
    title: "Two-way audio for Expo",
    category: "Native audio · iOS & Android",
    excerpt:
      "We adapted Speechmatics’ Expo module so a voice app can record and play audio at the sample rate its server expects.",
    color: "#3f488c",
    thumbnail: null,
    source: "https://github.com/david-mackay/expo-two-way-audio-upsampled",
    sourceLabel: "Explore our fork",
    question: "Can we skip a conversion?",
    decision:
      "A second of speech recorded at 16 kHz contains 16,000 samples. Our voice service expected 24,000. We added a sample rate option to the Expo module and passed it through to the native audio engines on both platforms. With 24 kHz as the default, the server can skip a conversion on every chunk of speech.",
    stack: ["Expo", "React Native", "Swift", "Kotlin"],
  },
  {
    slug: "liquidity-monitoring",
    title: "Liquidity monitoring",
    category: "Network tools · Rust & Solana",
    excerpt:
      "We built a Rust prototype to inspect a Solana pool account, look up a pair of tokens and check the connection to the network.",
    color: "#1e585c",
    thumbnail: null,
    source:
      "https://github.com/david-mackay/pool-monitor/blob/main/src/main.rs",
    sourceLabel: "Read the source",
    question: "What can a pool address tell us?",
    decision:
      "We gave each question its own request. A network check returns the current slot. A pool lookup returns the account balance in lamports and the size of its data. Looking up a pair fetches both token accounts together. Calculating the value of the reserves would require another step to interpret the pool’s data.",
    stack: ["Rust", "Actix Web", "Solana RPC"],
  },
];
