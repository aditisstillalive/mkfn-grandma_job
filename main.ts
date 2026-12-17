// Explain Your Job to Grandma in One Line — make.fun entry.
// Picks one sentence (<= 25 words, <= 200 chars) from a hand-written shortlist,
// ranked by the judge's own criteria in order, checks the gate, and writes it to
// /output/entry.txt (OUTPUT_DIR overrides the folder for local runs).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Scores 1-5 per judge criterion, most important first:
// job = modern job explained plainly, laugh = lands on one read,
// kitchen = everyday image grandma knows, fresh = not the worn pun.
type Candidate = { job: string; line: string; score: [job: number, laugh: number, kitchen: number, fresh: number] };

const SHORTLIST: Candidate[] = [
  {
    job: "app tester",
    line: "I told Grandma a company pays me to test phone apps by pressing all the wrong buttons, and she demanded twelve years' back pay.",
    score: [5, 5, 5, 5],
  },
  {
    job: "IT helpdesk",
    line: "I'm IT support, Grandma: strangers ring me all day so I can ask them what I ask you every Sunday, is it plugged in?",
    score: [5, 4, 5, 2],
  },
  {
    job: "security tester",
    line: "Grandma, a bank pays me to break into it and leave a polite note saying which window I used.",
    score: [4, 4, 4, 4],
  },
  {
    job: "social media manager",
    line: "I chat over the garden fence all day for a yoghurt company, Grandma, and the yoghurt has more friends than I do.",
    score: [3, 4, 4, 4],
  },
  {
    job: "data analyst",
    line: "I count things for a living, Grandma, like you counting the biscuits, except my chart proves it was Grandpa.",
    score: [4, 4, 5, 3],
  },
  {
    job: "cloud engineer",
    line: "I mind everyone's photos in a giant cupboard in Ireland, Grandma, and if I trip on the plug, a million weddings vanish.",
    score: [4, 3, 3, 4],
  },
  {
    job: "AI prompt writer",
    line: "I write recipes for a computer, Grandma, and like your sister it swaps the sugar for salt and swears it's better.",
    score: [3, 4, 5, 4],
  },
  {
    job: "delivery app rider",
    line: "Grandma, grown adults pay me eight pounds through their phone to carry their soup two streets.",
    score: [4, 3, 4, 3],
  },
];

// Lexicographic on the criteria, as the judge decides pairs.
function rank(a: Candidate, b: Candidate): number {
  for (let i = 0; i < a.score.length; i++) if (a.score[i] !== b.score[i]) return b.score[i] - a.score[i];
  return a.line.length - b.line.length; // tighter wins the rest
}

// Words grandma would need explained: the brief's criterion 5 bans industry jargon.
const JARGON = /\b(QA|UX|UI|API|cloud|server|SaaS|KPI|deploy|backend|frontend|stakeholder)\b/i;

// The sealed gate (1-200 chars) plus the brief's shape: one sentence, <= 25 words,
// grandma named so the judge sees who is being told, and plain words.
function passesGate(line: string): boolean {
  const words = line.trim().split(/\s+/).length;
  const sentences = line.split(/[.!?](\s|$)/).filter((s) => s && s.trim()).length;
  return (
    words <= 25 &&
    line.length >= 1 &&
    line.length <= 200 &&
    sentences === 1 &&
    /grandma/i.test(line) &&
    !JARGON.test(line)
  );
}

const pick = SHORTLIST.filter((c) => passesGate(c.line)).sort(rank)[0];
if (!pick) throw new Error("no candidate passes the gate");

const dir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(dir, { recursive: true });
writeFileSync(join(dir, "entry.txt"), pick.line + "\n", "utf8");
console.log(`${pick.job}: ${pick.line}`);
