import { appendUcpEvidence } from "./ucp-evidence.mjs";
import { mountGuidedStudy } from "./guided-study.mjs";
import { modes, profiles, loadProgress, saveProgress, recordAnswer, reviewRank } from "./learning.mjs";
import { companies, people } from "./data.mjs";

const ROUND_SIZE = 12;
const rosterUrl = "https://basistheory.ai/consortium";
const companiesById = new Map(companies.map(company => [company.id, company]));

const byId = id => document.getElementById(id);
const board = byId("board");
const results = byId("results");
const progress = byId("progress");
const prompt = byId("prompt");
const answerList = byId("answers");
const feedback = byId("feedback");
const image = byId("subject-image");
const fallback = byId("image-fallback");
const next = byId("next");
const skip = byId("skip");
const review = byId("review");
const sources = byId("sources");

let studyProgress = loadProgress();
let mode = "mixed";
let deck = [];
let cursor = 0;
let tally = 0;
let missed = [];
let answered = false;
let question;
let questionsPlayed = 0;

function shuffled(items) {
  const result = [...items];
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function companyChoices(company) {
  const groups = new Set([company.group]);
  const choices = [{ value: company.id, label: company.description }];
  for (const option of shuffled(companies)) {
    if (groups.has(option.group)) continue;
    groups.add(option.group);
    choices.push({ value: option.id, label: option.description });
    if (choices.length === 4) break;
  }
  return shuffled(choices);
}

function personChoices(person, quizMode = "face-to-name") {
  const candidates = shuffled(people.filter(candidate =>
    candidate.id !== person.id && (quizMode === "school-to-person" || candidate.group === person.group)
    && (quizMode !== "title-to-face" || (!candidate.avatar && candidate.portrait))
    && (quizMode !== "school-to-person" || (profiles[candidate.id]?.school && profiles[candidate.id].school !== profiles[person.id].school))
  ));
  const ranked = candidates.sort((a, b) => (
    Number(a.company === person.company) - Number(b.company === person.company)
    || Number(b.kind === person.kind) - Number(a.kind === person.kind)
  ));
  const options = [];
  const seen = new Set();
  for (const candidate of [person, ...ranked]) {
    const label = quizMode === "face-to-title" ? candidate.role : candidate.name;
    if (seen.has(label)) continue;
    seen.add(label);
    options.push({
      value: candidate.id,
      label,
      imagePath: quizMode === "title-to-face" ? "portraits/" + candidate.portrait : undefined,
    });
    if (options.length === 4) break;
  }
  return shuffled(options);
}

function personCompanyChoices(person) {
  const others = shuffled(companies.filter(company => company.id !== person.company)).slice(0, 3);
  return shuffled([companiesById.get(person.company), ...others]).map(company => ({
    value: company.id,
    label: company.name,
  }));
}

function eligibleFor(quizMode) {
  const { field } = modes[quizMode];
  return people.filter(person => {
    if (field && !profiles[person.id]?.[field]) return false;
    if (!field && (!person.portrait || person.avatar)) return false;
    if (quizMode === "title-to-face" && people.some(other =>
      other.id !== person.id && other.company === person.company && other.role === person.role
    )) return false;
    return personChoices(person, quizMode).length >= 2;
  });
}

const modePools = Object.fromEntries(Object.keys(modes).map(id => [id, eligibleFor(id)]));

function prioritize(entries) {
  const now = Date.now();
  return shuffled(entries).sort((a, b) =>
    reviewRank(studyProgress[a.id], now) - reviewRank(studyProgress[b.id], now)
  );
}

function buildDeck(activeMode) {
  if (modes[activeMode]) {
    const pool = prioritize(modePools[activeMode]);
    const women = pool.filter(person => person.group === "women");
    const men = pool.filter(person => person.group === "men");
    const order = women.flatMap((person, index) => [person, men[index]].filter(Boolean));
    order.push(...men.slice(women.length));
    return shuffled(order.slice(0, ROUND_SIZE)).map(entry => ({ type: "person", entry, quizMode: activeMode }));
  }
  const companyDeck = shuffled(companies).map(entry => ({ type: "company", entry }));
  if (activeMode === "companies") return companyDeck.slice(0, ROUND_SIZE);
  const peopleCount = activeMode === "people" ? ROUND_SIZE : ROUND_SIZE / 2;
  const balancedPeople = ["women", "men"].flatMap(group => {
    const pool = prioritize(people.filter(person => person.group === group));
    const advocate = pool.find(person => person.kind === "devrel");
    const others = pool.filter(person => person !== advocate);
    return advocate
      ? [advocate, ...others.slice(0, peopleCount / 2 - 1)]
      : others.slice(0, peopleCount / 2);
  });
  const personDeck = shuffled(balancedPeople).map(entry => ({ type: "person", entry }));
  if (activeMode === "people") return personDeck;

  const leadIndex = companyDeck.findIndex(({ entry }) => entry.founding);
  const [lead] = companyDeck.splice(leadIndex, 1);
  companyDeck.unshift(lead);
  return Array.from({ length: ROUND_SIZE }, (_, index) => {
    const source = index % 2 === 0 ? companyDeck : personDeck;
    return source.shift();
  });
}

function makeQuestion({ type, entry, quizMode }) {
  if (type === "company") {
    return {
      imagePath: "logos/" + entry.logo,
      caption: entry.name,
      label: entry.founding ? "Founding member" : "Consortium member",
      correct: entry.id,
      clue: "What does this company do?",
      hint: "Pick the description that best fits " + entry.name + ".",
      explanation: entry.description,
      source: entry.source,
      choices: companyChoices(entry),
      ucp: entry.ucp,
    };
  }

  if (quizMode) {
    const config = modes[quizMode];
    const company = companiesById.get(entry.company);
    const text = config.field ? profiles[entry.id][config.field]
      : quizMode === "title-to-face" ? entry.role + " at " + company.name : "";
    return {
      text,
      imagePath: text ? null : "portraits/" + entry.portrait,
      caption: text ? "" : quizMode === "face-to-title" ? "" : entry.role,
      label: config.label,
      correct: entry.id,
      clue: config.prompt,
      hint: "",
      explanation: entry.name + " — " + entry.role + " at " + company.name + ".",
      source: entry.source,
      choices: personChoices(entry, quizMode),
    };
  }

  return {
    imagePath: "portraits/" + entry.portrait,
    caption: entry.avatar ? entry.name : entry.role,
    label: entry.avatar ? entry.role : "People",
    correct: entry.avatar ? entry.company : entry.id,
    clue: entry.avatar ? "Which company is this person from?" : "Who is this?",
    hint: entry.avatar ? "Pick the organization associated with " + entry.name + "." : "Pick the name that matches the portrait.",
    explanation: entry.name + " — " + entry.role + " at " + companiesById.get(entry.company).name + ".",
    source: entry.source,
    choices: entry.avatar ? personCompanyChoices(entry) : personChoices(entry),
  };
}

function renderHud() {
  byId("question-count").textContent = Math.min(cursor + 1, deck.length) + " / " + deck.length;
  byId("score").textContent = tally;
  progress.setAttribute("aria-valuemax", deck.length);
  progress.setAttribute("aria-valuenow", questionsPlayed);
  progress.replaceChildren(...deck.map((_, index) => {
    const segment = document.createElement("span");
    segment.className = index < questionsPlayed ? "done" : index === cursor ? "active" : "";
    segment.setAttribute("aria-hidden", "true");
    return segment;
  }));
}

function renderChoices() {
  answerList.replaceChildren(...question.choices.map((choice, index) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "answer";
    const key = document.createElement("span");
    key.className = "answer-key";
    key.setAttribute("aria-hidden", "true");
    key.textContent = index + 1;
    const label = document.createElement("span");
    label.textContent = choice.label;
    if (choice.imagePath) {
      button.setAttribute("aria-label", "Portrait " + (index + 1));
      const portrait = document.createElement("img");
      portrait.className = "answer-photo";
      portrait.alt = "";
      portrait.src = "./assets/" + choice.imagePath;
      label.textContent = "";
      label.append(portrait);
    }
    button.append(key, label);
    button.addEventListener("click", () => submitAnswer(choice.value));
    return button;
  }));
}

function renderQuestion(moveFocus) {
  const { type, entry } = deck[cursor];
  answered = false;
  question = makeQuestion(deck[cursor]);
  renderHud();
  board.hidden = false;
  results.hidden = true;
  feedback.hidden = true;
  next.hidden = true;
  skip.hidden = false;
  prompt.textContent = question.clue;
  byId("question-hint").textContent = question.hint;
  byId("subject-type").textContent = question.label;
  byId("subject-name").textContent = question.caption;
  byId("subject-visual").classList.toggle("is-portrait", type === "person" && !entry.avatar);
  byId("subject-visual").classList.toggle("is-avatar", Boolean(entry.avatar));
  fallback.hidden = true;
  image.hidden = !question.imagePath;
  const clueText = byId("text-clue");
  clueText.textContent = question.text || "";
  clueText.hidden = !question.text;
  byId("subject-visual").classList.toggle("text-clue", Boolean(question.text));
  image.alt = type === "person" ? entry.avatar ? "Public profile avatar" : "Portrait of the quiz subject" : entry.name + " logo";
  const currentQuestion = question;
  image.onerror = () => {
    if (question !== currentQuestion || !question.imagePath) return;
    image.hidden = true;
    fallback.hidden = false;
    if (type === "person" && !entry.avatar && !answered) {
      question.correct = entry.company;
      question.choices = personCompanyChoices(entry);
      byId("subject-type").textContent = entry.role;
      byId("subject-name").textContent = entry.name;
      prompt.textContent = "Which company is this person from?";
      byId("question-hint").textContent = "Pick the organization associated with " + entry.name + ".";
      renderChoices();
    }
    fallback.textContent = entry.name.split(/\s+/).slice(0, 2).map(word => word[0]).join("").toUpperCase();
  };
  if (question.imagePath) image.src = "./assets/" + question.imagePath;
  renderChoices();
  if (moveFocus) {
    prompt.focus({ preventScroll: true });
    if (board.getBoundingClientRect().top < 0) board.scrollIntoView({ block: "start" });
  }
}

function submitAnswer(value) {
  if (answered || !results.hidden) return;
  answered = true;
  questionsPlayed++;
  const correct = value === question.correct;
  if (value !== null) {
    recordAnswer(studyProgress, deck[cursor].entry.id, correct);
    renderStudyProgress();
  }
  if (correct) tally++;
  else missed.push(deck[cursor]);
  renderHud();
  for (const [index, button] of [...answerList.children].entries()) {
    button.disabled = true;
    if (question.choices[index].imagePath) {
      const name = question.choices[index].label;
      const portrait = button.querySelector("img");
      portrait.alt = name;
      button.setAttribute("aria-label", name);
    }
    const option = question.choices[index].value;
    if (option === question.correct) {
      button.classList.add("correct");
      button.firstElementChild.textContent = "✓";
      button.setAttribute("aria-label", question.choices[index].label + " Correct answer.");
    } else if (option === value) {
      button.classList.add("incorrect");
      button.firstElementChild.textContent = "×";
      button.setAttribute("aria-label", question.choices[index].label + " Your answer.");
    }
  }
  byId("verdict").textContent = correct ? "Correct" : value === null ? "Skipped" : "Incorrect";
  byId("explanation").textContent = question.explanation;
  byId("answer-source").href = question.source;
  const evidence = byId("answer-ucp");
  evidence.replaceChildren();
  appendUcpEvidence(evidence, question.ucp);
  feedback.hidden = false;
  skip.hidden = true;
  next.textContent = cursor + 1 === deck.length ? "See results" : "Next question";
  next.hidden = false;
  next.focus({ preventScroll: true });
}

function advance() {
  if (!answered || !results.hidden) return;
  cursor++;
  if (cursor < deck.length) {
    renderQuestion(true);
    return;
  }
  board.hidden = true;
  results.hidden = false;
  byId("result-title").textContent = tally + " / " + deck.length;
  byId("result-summary").textContent = tally === deck.length
    ? "You got every question right."
    : "You got " + tally + " right and missed " + missed.length + ".";
  review.hidden = missed.length === 0;
  byId("result-title").focus();
}

function startRound(newDeck, moveFocus) {
  deck = newDeck;
  missed = [];
  cursor = 0;
  tally = 0;
  questionsPlayed = 0;
  renderQuestion(moveFocus);
}

function link(label, href) {
  const element = document.createElement("a");
  element.href = href;
  element.textContent = label;
  element.target = "_blank";
  element.rel = "noopener noreferrer";
  return element;
}

function sourceGroup(label, entries) {
  const details = document.createElement("details");
  const summary = document.createElement("summary");
  summary.textContent = label;
  const list = document.createElement("ul");
  list.append(...entries);
  details.append(summary, list);
  return details;
}

function renderSources() {
  const intro = document.createElement("p");
  intro.append("Membership and most logos come from ", link("Basis Theory’s consortium roster", rosterUrl), ".");
  const companySources = [...companies].sort((a, b) => a.name.localeCompare(b.name)).map(company => {
    const row = document.createElement("li");
    row.append(link(company.name, company.source));
    if (company.logoSource) row.append(" · ", link("logo", company.logoSource));
    return row;
  });
  const peopleSources = [...people].sort((a, b) => a.name.localeCompare(b.name)).map(person => {
    const row = document.createElement("li");
    row.append(link(person.name, person.source), " — " + person.role + ", " + companiesById.get(person.company).name);
    if (person.photoSource !== person.source) row.append(" · ", link(person.avatar ? "avatar" : "portrait", person.photoSource));
    return row;
  });
  const note = document.createElement("p");
  note.textContent = "The company deck covers the full roster. People questions use sourced roles and published portraits or profile avatars.";
  byId("sources-content").append(intro, note,
    sourceGroup(companies.length + " company profiles", companySources),
    sourceGroup(people.length + " people profiles", peopleSources));
}

const study = byId("study");
const studySearch = byId("study-search");
const studyButtons = [...study.querySelectorAll("[data-study]")];
let studyMode = "companies";

function searchable(text) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase();
}

function renderStudy() {
  const isCompany = studyMode === "companies";
  const query = searchable(studySearch.value.trim());
  const entries = (isCompany ? companies : people).map(entry => ({
    name: entry.name,
    detail: isCompany ? entry.description : [entry.role + " · " + companiesById.get(entry.company).name, ...Object.values(profiles[entry.id] || {})].join(" · "),
    image: isCompany ? "logos/" + entry.logo : "portraits/" + entry.portrait,
    source: entry.source,
    ucp: entry.ucp,
  })).filter(entry => {
    const evidence = entry.ucp ? " UCP Universal Commerce Protocol " + entry.ucp.summary : "";
    return searchable(entry.name + " " + entry.detail + evidence).includes(query);
  })
    .sort((a, b) => a.name.localeCompare(b.name));

  byId("study-count").textContent = entries.length ? entries.length + " matching profiles" : "No matching profiles";
  byId("study-cards").replaceChildren(...entries.map(entry => {
    const card = document.createElement("article");
    card.className = "study-card";
    const photo = document.createElement("img");
    photo.src = "./assets/" + entry.image;
    photo.alt = "";
    photo.loading = "lazy";
    const content = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = entry.name;
    const detail = document.createElement("p");
    detail.textContent = entry.detail;
    content.append(title, detail, link("Source", entry.source));
    appendUcpEvidence(content, entry.ucp);
    card.append(photo, content);
    return card;
  }));
}

byId("open-study").addEventListener("click", () => {
  renderStudy();
  study.showModal();
});
studySearch.addEventListener("input", renderStudy);
for (const button of studyButtons) {
  button.addEventListener("click", () => {
    studyMode = button.dataset.study;
    for (const option of studyButtons) option.setAttribute("aria-pressed", option === button);
    renderStudy();
  });
}

for (const [id, config] of Object.entries(modes)) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "secondary mode-card";
  button.dataset.mode = id;
  button.setAttribute("aria-pressed", "false");
  const title = document.createElement("strong");
  title.textContent = config.label;
  const detail = document.createElement("small");
  const count = modePools[id].length;
  detail.textContent = count < 2 ? "Needs 2+ people with this information" : count + " profiles";
  button.disabled = count < 2;
  button.append(title, detail);
  byId("learning-modes").insertBefore(button, byId("open-flashcards"));
}

function renderStudyProgress() {
  const records = Object.entries(studyProgress).filter(([id]) => !id.startsWith("guided:")).map(([, record]) => record);
  const reviewed = records.length;
  const learned = records.filter(record => record.box >= 4).length;
  byId("study-progress").textContent = reviewed + " reviewed · " + learned + " learned";
}

byId("reset-progress").addEventListener("click", () => {
  if (!confirm("Reset study progress for all people and companies on this browser?")) return;
  studyProgress = {};
  saveProgress(studyProgress);
  renderStudyProgress();
});

const flashcards = byId("flashcards");
let flashDeck = [];
let flashIndex = 0;

function showFlashcard() {
  const card = flashDeck[flashIndex];
  const isPerson = Boolean(card.portrait);
  byId("flashcard-count").textContent = (flashIndex + 1) + " / " + flashDeck.length;
  byId("flashcard-image").src = "./assets/" + (isPerson ? "portraits/" + card.portrait : "logos/" + card.logo);
  byId("flashcard-image").alt = isPerson ? "Profile image" : "Company logo";
  byId("flashcard-prompt").textContent = isPerson ? "Who is this?" : "What does this company do?";
  byId("flashcard-name").textContent = card.name;
  const profile = profiles[card.id] || {};
  byId("flashcard-detail").textContent = isPerson
    ? [card.role + " at " + companiesById.get(card.company).name, profile.fact, profile.working, profile.school].filter(Boolean).join(" · ")
    : card.description;
  byId("flashcard-source").href = card.source;
  const evidence = byId("flashcard-ucp");
  evidence.replaceChildren();
  appendUcpEvidence(evidence, card.ucp);
  byId("flashcard-answer").hidden = true;
  byId("flip-card").hidden = false;
}

function startFlashcards(entries) {
  flashDeck = prioritize(entries);
  flashIndex = 0;
  showFlashcard();
  if (study.open) study.close();
  flashcards.showModal();
}

byId("open-flashcards").addEventListener("click", () => startFlashcards(people));
byId("directory-flashcards").addEventListener("click", () => startFlashcards(studyMode === "people" ? people : companies));
byId("flip-card").addEventListener("click", () => {
  byId("flashcard-answer").hidden = false;
  byId("flip-card").hidden = true;
  byId("knew-card").focus();
});
for (const [id, correct] of [["review-again", false], ["knew-card", true]]) {
  byId(id).addEventListener("click", () => {
    recordAnswer(studyProgress, flashDeck[flashIndex].id, correct);
    renderStudyProgress();
    flashIndex++;
    if (flashIndex === flashDeck.length) flashcards.close();
    else {
      showFlashcard();
      byId("flip-card").focus();
    }
  });
}

const modeButtons = [...document.querySelectorAll("[data-mode]")];
for (const button of modeButtons) {
  button.addEventListener("click", () => {
    if (button.dataset.mode === mode) return;
    mode = button.dataset.mode;
    for (const option of modeButtons) option.setAttribute("aria-pressed", option === button);
    startRound(buildDeck(mode), false);
  });
}
next.addEventListener("click", advance);
skip.addEventListener("click", () => submitAnswer(null));
byId("play-again").addEventListener("click", () => startRound(buildDeck(mode), true));
review.addEventListener("click", () => startRound(shuffled(missed), true));
byId("open-sources").addEventListener("click", () => sources.showModal());
document.addEventListener("keydown", event => {
  if (event.repeat || event.defaultPrevented || event.ctrlKey || event.altKey || event.metaKey || sources.open || study.open || flashcards.open || byId("guided").open || !results.hidden) return;
  if (!answered && /^[1-4]$/.test(event.key) && question.choices[Number(event.key) - 1]) {
    event.preventDefault();
    submitAnswer(question.choices[Number(event.key) - 1].value);
  }
});

mountGuidedStudy({ companies, people, records: () => studyProgress, shuffled });
renderSources();
renderStudyProgress();
startRound(buildDeck(mode), false);
