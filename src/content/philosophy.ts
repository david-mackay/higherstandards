export type Principle = {
  id: string;
  title: string;
  summary: string;
  body: string;
};
export const principles: Principle[] = [
  {
    id: "restraint",
    title: "Leave room",
    summary: "What can we remove?",
    body: "Read receipts would be easy to add to Luv Lettrs. They would also make it harder to open a letter, sit with it for a few days and reply when the words come. That space belongs to the reader.",
  },
  {
    id: "workflow",
    title: "Watch the work",
    summary: "Where does the job really start?",
    body: "The teacher who inspired Graider brought home stacks of papers. We started with the stack on her desk. Now a teacher can photograph a whole class’s work and still check a single handwritten answer.",
  },
  {
    id: "honesty",
    title: "Show progress",
    summary: "What is happening right now?",
    body: "A letter that takes two hours to arrive needs a place to spend those two hours. The outbox in Luv Lettrs shows the sender how long is left on the journey.",
  },
  {
    id: "voice",
    title: "Write for the moment",
    summary: "What needs to be said?",
    body: "The welcome letter in Luv Lettrs can take its time. The cue to pass the phone in Shh! has to land in a glance. The same person might use both apps in the same evening.",
  },
  {
    id: "craft",
    title: "Make room for judgement",
    summary: "Who gets the last word?",
    body: "A mark on a paper matters to the student receiving it. In Graider the teacher can revisit the original answer, adjust the points and explain the decision in their own words.",
  },
  {
    id: "native",
    title: "Respect attention",
    summary: "Where should someone be looking?",
    body: "In Shh! most of the action happens across the table. A clue giver needs to glance down for the next word and look straight back at their friends. That sets the size of the type and the placement of the controls.",
  },
];
export const studioStatement = {
  headline: "Software should know what it's for.",
  lead: "We build mobile apps, customer portals and internal tools for teams that have outgrown spreadsheets and group chats. We also make games for friends around a table.",
  closing:
    "What takes your team longer than it should? Send us an example and we’ll talk it through with you.",
};
