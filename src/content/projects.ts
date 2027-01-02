import { engineering } from "./engineering";

export type ProjectBeat = {
  image: string;
  alt: string;
  title: string;
  body: string;
};

export type Project = {
  slug: string;
  title: string;
  label: string;
  tagline: string;
  category: string;
  excerpt: string;
  hero: string;
  stack: string[];
  role: string;
  color: string;
  backdrop: string;
  thumbnail: string;
  screenHeight: number;
  beats: ProjectBeat[];
  links: { label: string; url: string }[];
  question: string;
  decision: string;
};

export const projects: Project[] = [
  {
    slug: "graider",
    label: "Graider",
    title: "Graider",
    tagline: "From a stack of papers to a gradebook",
    category: "Education · Web & iOS",
    excerpt:
      "Teachers photograph a stack of papers, review AI-assisted marks against their own answer key and send each student feedback.",
    hero: "We built Graider for our founder’s mother, an instructor who brings home stacks of papers. She needed a way to mark a whole class at once and still give a single answer a second look.",
    stack: ["Next.js", "Expo", "PostgreSQL", "BullMQ"],
    role: "Product design, web and iOS development",
    color: "#235342",
    backdrop: "#c4d4c7",
    thumbnail: "/projects/graider/check.webp",
    screenHeight: 1435,
    links: [
      { label: "Visit Graider", url: "https://graider.org/" },
      { label: "App Store", url: "https://apps.apple.com/app/id6790534044" },
    ],
    question: "How much credit would you give for 6/9?",
    decision:
      "The question asks for 12/18 in simplest terms. The student divided both numbers by two. The fraction is equivalent, but there’s one step left. In this example the teacher gives three marks out of four and explains how to finish. That judgement is why the paper, answer key and editable score belong together.",
    beats: [
      {
        image: "/projects/graider/check.webp",
        alt: "Demo teacher reviewing a handwritten fractions answer alongside the answer key",
        title: "Check the handwriting",
        body: "After scanning the papers, a teacher can open the original page and correct a misread answer before grading.",
      },
      {
        image: "/projects/graider/feedback.webp",
        alt: "The sample response 6/9 earns three marks out of four with an explanation",
        title: "Review a single mark",
        body: "Compare the answer with the key, adjust the points and give the student a specific next step.",
      },
      {
        image: "/projects/graider/class.webp",
        alt: "Sample class results for eight fictional students with individual PDF sharing links",
        title: "Hand back the work",
        body: "The class view brings the stack back together. Open any paper or share a graded PDF with that student.",
      },
    ],
  },
  {
    slug: "letters-with-love",
    label: "Luv Lettrs",
    title: "Luv Lettrs",
    tagline: "A letter worth waiting for",
    category: "Correspondence · iOS",
    excerpt:
      "Choose paper, write to a pen pal and decide how long the letter will take to reach them. The wait is part of the gift.",
    hero: "Luv Lettrs began with a little flirting. We wanted a letter on a phone to feel as personal as one slipped under a door. So we gave the sender a choice of paper, a wax seal and a say in when the letter arrives.",
    stack: ["Swift", "Expo", "React Native", "PostgreSQL"],
    role: "Product design, iOS development and writing",
    color: "#872e39",
    backdrop: "#edc9bd",
    thumbnail: "/projects/letters-with-love/paper.webp",
    screenHeight: 1428,
    links: [
      { label: "App Store", url: "https://apps.apple.com/app/id6779045724" },
    ],
    question: "What should a letter feel like before you open it?",
    decision:
      "We explored that question through the wax seal. A deep red seal reads differently from a pine green one, even on the same envelope. The material, the pressure of the stamp and the moment the wax gives way all help the sender say something before the first line.",
    beats: [
      {
        image: "/projects/letters-with-love/paper.webp",
        alt: "A midnight blue sheet of stationery with delivery times and a paper picker",
        title: "Set the mood",
        body: "Start with the paper. Midnight Ink makes a short note feel different from the same words on a cream sheet.",
      },
      {
        image: "/projects/letters-with-love/ember.webp",
        alt: "The Ember paper editor with a two-minute reading window selected",
        title: "Write something fleeting",
        body: "With Ember paper, the sender chooses a reading window. The countdown begins when the recipient opens the letter.",
      },
      {
        image: "/projects/letters-with-love/journey.webp",
        alt: "The sender’s outbox showing a letter still in transit",
        title: "Let the letter travel",
        body: "A sender can check the outbox to see how much of the journey is left. A note written tonight can arrive two weeks from now.",
      },
    ],
  },
  {
    slug: "shh",
    label: "Shh!",
    title: "Shh! You can’t say that!",
    tagline: "One phone. Five forbidden words.",
    category: "Party game · iOS",
    excerpt:
      "Pass the phone and race the clock. Get your friends to guess the word without using the five most obvious clues.",
    hero: "At a good game night, everyone is looking at each other. We gave one phone the job of handling the cards, the timer and the score so everyone in the room could play.",
    stack: ["Swift", "SwiftUI", "StoreKit 2"],
    role: "Game design and iOS development",
    color: "#4b318b",
    backdrop: "#ccc1ea",
    thumbnail: "/projects/shh/pizza.webp",
    screenHeight: 1435,
    links: [],
    question: "How do you keep the room playing?",
    decision:
      "Only the clue giver needs to read the phone. A quick handoff shows who goes next and gives them a moment to get ready before the clock starts. The built-in decks work offline, so the game can start wherever the group happens to be.",
    beats: [
      {
        image: "/projects/shh/pizza.webp",
        alt: "A timed Pizza card with five forbidden words and scoring controls",
        title: "Beat the clock",
        body: "Describe Pizza without saying cheese, slice, Italian, pepperoni or delivery. Mark a correct guess, skip a card or own up to a slip.",
      },
      {
        image: "/projects/shh/decks.webp",
        alt: "The deck picker with Party Mix, Wild Things and Road Trip selected",
        title: "Mix the decks",
        body: "Choose topics the room knows. Play in teams or split into a free-for-all with just two people.",
      },
      {
        image: "/projects/shh/score.webp",
        alt: "The end-of-turn breakdown of correct guesses, skips and penalties for both teams",
        title: "Settle the score",
        body: "At the end of a turn, everyone can see which cards scored and which cost a point. Then the phone changes hands.",
      },
    ],
  },
  {
    slug: "mackay-poker-club",
    label: "Mackay Poker Club",
    title: "Mackay Poker Club",
    tagline: "A shared chip table for home games",
    category: "Poker chip table · Multiplayer web",
    excerpt:
      "Keep the deck on the table and the chips on your phones. Everyone sees the same pot, whose turn it is and where each chip went.",
    hero: "A pack of cards fits in a pocket. A case of chips takes a little more planning. We built a shared chip table for friends who want to deal their own cards, with the option to play the whole hand on their phones.",
    stack: ["React", "TypeScript", "Supabase Realtime"],
    role: "Table design, betting logic and real-time sync",
    color: "#1b5345",
    backdrop: "#d8c79d",
    thumbnail: "/projects/mackay-poker-club/table.webp",
    screenHeight: 1428,
    links: [
      { label: "Open the table", url: "https://poker-chips-kappa.vercel.app/" },
    ],
    question: "How do eight people agree on the pot?",
    decision:
      "We keep a shared ledger of blinds, bets and payouts. If two phones act on different versions of the table, the older one catches up before its move can count. Players can open the ledger and retrace a hand without asking everyone to remember their bets.",
    beats: [
      {
        image: "/projects/mackay-poker-club/table.webp",
        alt: "Eight players around a green Hold’em table with 80 chips in the pot and the active seat highlighted",
        title: "Find your seat",
        body: "Your seat stays at the bottom. A gold outline marks the next player to act, and the available moves sit within reach of your thumb.",
      },
      {
        image: "/projects/mackay-poker-club/home.webp",
        alt: "Table setup with physical or digital cards, blind sizes and a starting buy-in",
        title: "Choose who deals",
        body: "The host sets the blinds and starting stack. Choose physical cards to track chips alone, or let the app deal the cards too.",
      },
      {
        image: "/projects/mackay-poker-club/sizing.webp",
        alt: "The bet panel shows a half-pot bet of 40 against a pot of 80",
        title: "Size a bet",
        body: "Half the pot is one tap away. The amount stays visible beside the table until the player confirms the bet.",
      },
    ],
  },
  {
    slug: "abc-fast-or-slow",
    label: "ABC Fast or Slow",
    title: "ABC Fast or Slow",
    tagline: "One letter, six categories and a race to finish",
    category: "Word game · Multiplayer web",
    excerpt:
      "Someone runs through the alphabet in their head. Call “stop,” race to fill six categories and let your friends vote on the answers.",
    hero: "We brought a pen-and-paper alphabet game to the browser. One player chooses fast or slow. Another silently counts through the alphabet until they hear “stop.” Whatever letter they land on belongs to everyone.",
    stack: ["Cloudflare Workers", "Durable Objects", "WebSockets"],
    role: "Game design, multiplayer rooms and scoring",
    color: "#234a76",
    backdrop: "#b7d9ea",
    thumbnail: "/projects/abc-fast-or-slow/home.webp",
    screenHeight: 1428,
    links: [
      {
        label: "Play ABC Fast or Slow",
        url: "https://abc-fast-or-slow.pilot-47924eab.workers.dev/",
      },
    ],
    question: "Does the fastest player win?",
    decision:
      "The first player to finish locks the answers for everyone. Matching words in the same category score zero. The group votes on the rest, with one point for a majority yes. We left that judgement to the people playing so a local place name or favourite dish gets a fair hearing.",
    beats: [
      {
        image: "/projects/abc-fast-or-slow/home.webp",
        alt: "ABC Fast or Slow’s blue lobby with buttons to create or join a room",
        title: "Bring friends in",
        body: "Pick a nickname and share the room link. The host chooses how many rounds to play before the first count.",
      },
      {
        image: "/projects/abc-fast-or-slow/play.webp",
        alt: "Five answers beginning with M, including Macaw and May Pen, with Food still open",
        title: "Race the room",
        body: "The letter is M. You have May Pen for a place and macaw for an animal. Can you think of a food before someone else finishes?",
      },
      {
        image: "/projects/abc-fast-or-slow/vote.webp",
        alt: "Players vote yes or no on each other’s unique answers for the letter M",
        title: "Have your say",
        body: "Everyone votes on other players’ unique answers. The results show the votes and points before the next round starts.",
      },
    ],
  },
];
export const contentStudio = {
  slug: "content-studio",
  title: "ContentStudio",
  category: "3D animation · Blender & Unreal Engine",
  excerpt:
    "We built a production tool for our animated shorts. Follow one classroom scene from a scrap of homework to a goldfish’s reaction.",
  color: "#82401e",
  thumbnail: "/projects/content-studio/eli.webp",
  alt: "Eli making his case to the teacher in Room 12",
  film: "/projects/content-studio/for-the-dog.mp4",
};

const allWork = [...projects, contentStudio, ...engineering];

export function getProject(slug: string) {
  return allWork.find((p) => p.slug === slug);
}
export function getProjectSlugs() {
  return allWork.map((p) => p.slug);
}
export function getAdjacentProjects(slug: string) {
  const index = allWork.findIndex((p) => p.slug === slug);
  return {
    index,
    total: allWork.length,
    prev: allWork[index - 1],
    next: allWork[index + 1],
  };
}
