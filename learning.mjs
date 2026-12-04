export const modes = {
  "face-to-name": { label: "Face → Name", prompt: "Who is this?" },
  "title-to-face": { label: "Title → Face", prompt: "Which portrait matches this role?" },
  "face-to-title": { label: "Face → Title", prompt: "What is this person’s role?" },
  "fact-to-person": { label: "Fact → Person", prompt: "Who matches this fact?", field: "fact" },
  "working-to-person": { label: "Working on → Person", prompt: "Who is working on this?", field: "working" },
  "school-to-person": { label: "School → Person", prompt: "Who studied here?", field: "school" },
};

const key = "acc-faces-progress-v1";
const intervals = [0, 0, 1, 3, 7, 21];
export function loadProgress() {
  try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; }
}
export function saveProgress(records) {
  try { localStorage.setItem(key, JSON.stringify(records)); } catch { /* Session progress still works. */ }
}
export function recordAnswer(records, id, correct, now = Date.now()) {
  const box = correct ? Math.min((records[id]?.box ?? 1) + 1, 5) : 1;
  records[id] = { box, due: now + intervals[box] * 86400000 };
  saveProgress(records);
}
export function reviewRank(record, now) {
  return !record ? 0 : record.due <= now ? record.box : 6 + (record.due - now) / 86400000;
}

// Clues are tied to public bios. Missing fields are omitted from their respective modes.
export const profiles = {
  "alexander-schiff": { fact: "Started coding at age nine and launched a first company at 12.", school: "Duke University" },
  "george-lawrence": { fact: "Is a published astronomer and previously worked as a software engineer at Palantir.", school: "Duke University" },
  "kimberly-shenk": { fact: "Served as a U.S. Air Force captain and led data science teams before founding Novi.", school: "Massachusetts Institute of Technology" },
  "neha-narkhede": { fact: "Co-founded Confluent and was one of the original creators of Apache Kafka." },
  "sachin-kulkarni": { fact: "Spent 11 years scaling distributed systems for risk management at Meta." },
  "yashi-shrestha": { fact: "Worked as a senior research chemist at Beautycounter.", school: "USC Marshall School of Business" },
  "rodrigo-fernandez-touza": { school: "Stanford Graduate School of Business" },
  "albina-nikiforova": { working: "Builds Masumi’s developer portal and agent integrations for autonomous payments." },
  "uttam-singh": { working: "Publishes Alchemy developer guides on onchain agent architectures, RPC infrastructure, and wallet tooling." },
  "sarthi-borkar": { working: "Builds developer tools and agent payment infrastructure across Masumi and its Sokosumi marketplace." },
  "ilan-zerbib": { working: "Leads Sapiom’s work on giving AI products access to funds and paid tools within user-set permissions." },
};
