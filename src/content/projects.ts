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
    hero: "I built Graider for my mom. She’s an instructor, and the papers she brings home come in stacks. She needed a way to mark a whole class at once and still give a single answer a second look.",
    stack: ["Next.js", "Expo", "PostgreSQL", "BullMQ"],
    role: "Product design, web and iOS development",
    color: "#235342",
    backdrop: "#c4d4c7",
    thumbnail: "/projects/graider/check.webp",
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
    hero: "I built this because there’s one person in my life I wanted to flirt with. Everything else grew out of a question. What would make a letter on a phone feel as personal as one slipped under a door?",
    stack: ["Swift", "Expo", "React Native", "PostgreSQL"],
    role: "Product design, iOS development and writing",
    color: "#872e39",
    backdrop: "#edc9bd",
    thumbnail: "/projects/letters-with-love/paper.webp",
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
    hero: "At a good game night, everyone is looking at each other. I wanted one phone to handle the cards, the timer and the score so everyone in the room could play.",
    stack: ["Swift", "SwiftUI", "StoreKit 2"],
    role: "Game design and iOS development",
    color: "#4b318b",
    backdrop: "#ccc1ea",
    thumbnail: "/projects/shh/pizza.webp",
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
];
export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}
export function getProjectSlugs() {
  return projects.map((p) => p.slug);
}
export function getAdjacentProjects(slug: string) {
  const index = projects.findIndex((p) => p.slug === slug);
  return {
    index,
    total: projects.length,
    prev: projects[index - 1],
    next: projects[index + 1],
  };
}
