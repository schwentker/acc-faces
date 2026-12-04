import { appendUcpEvidence } from "./ucp-evidence.mjs";
import { recordAnswer, reviewRank } from "./learning.mjs";

// Each lesson pairs adjacent products. Descriptions and source links come from the directory.
const comparisons = [
  {
    name: "Checkout for shopping apps",
    focus: "Compare a universal order API, an embedded cart SDK, and merchant-site ordering that can ask the customer to step in.",
    scenarios: {
      rye: "A developer needs one checkout API to place orders across online stores.",
      "henry-labs": "A shopping app wants to embed a cart and checkout that span multiple merchants.",
      cartai: "An ordering flow needs to place orders on merchant sites and ask the customer to step in when necessary.",
    },
  },
  {
    name: "Discovery and product catalogs",
    focus: "Compare preparing a merchant’s own data, searching across retailers, and tracking recommendations from AI assistants.",
    scenarios: {
      catalog: "A merchant wants to turn its product data into structured, current information for AI shopping.",
      "channel-3": "A developer needs cross-retailer product search with prices, availability, and affiliate commissions.",
      novi: "A brand wants to track how often AI assistants recommend its products.",
    },
  },
  {
    name: "Identity and agent trust",
    focus: "Compare verifying incoming agents, verifying people and businesses, and issuing credentials agents can present.",
    scenarios: {
      beltic: "A business wants to verify which AI agents are arriving and control what they can access.",
      persona: "A platform wants configurable identity checks when onboarding people or businesses.",
      skyfire: "An agent needs identity and payment credentials it can present when it checks out.",
    },
  },
  {
    name: "Payment and merchant risk",
    focus: "Compare payment performance monitoring, merchant underwriting, and real-time credit and compliance decisions.",
    scenarios: {
      pagos: "A payments team needs to identify processing problems and improve transaction performance.",
      coris: "A payments provider needs to underwrite merchants and monitor their risk over time.",
      oscilar: "A financial institution needs real-time fraud, credit, and compliance decisions together.",
    },
  },
  {
    name: "Spending controls for agents",
    focus: "Compare purchases against a connected card, single-use virtual cards, and rules for budgets and approvals.",
    scenarios: {
      agentcard: "An agent needs to buy against a connected card with spending limits and real-time tracking.",
      authoryze: "A buyer wants a fresh virtual card for each purchase to shield the funding card.",
      conto: "An owner wants each requested payment checked against budgets, payees, and approval limits.",
    },
  },
];
const meetingFields = [
  ["name", "Name"], ["company", "Company"], ["role", "Role"], ["product", "Talking point"],
];

function element(tag, content, className) {
  const node = document.createElement(tag);
  if (content) node.textContent = content;
  if (className) node.className = className;
  return node;
}

function control(label, action, className = "secondary") {
  const button = element("button", label, className);
  button.type = "button";
  button.addEventListener("click", action);
  return button;
}

function source(href, label = "Source") {
  const anchor = element("a", label);
  anchor.href = href;
  anchor.target = "_blank";
  anchor.rel = "noopener noreferrer";
  return anchor;
}

function picture(entry, alt) {
  const portrait = Boolean(entry.portrait);
  const image = element("img", "", portrait ? "guided-portrait" : "guided-logo");
  image.src = "./assets/" + (portrait ? "portraits/" + entry.portrait : "logos/" + entry.logo);
  image.alt = alt;
  return image;
}

export function mountGuidedStudy({ companies, people, records, shuffled }) {
  const dialog = document.getElementById("guided");
  const title = document.getElementById("guided-title");
  const content = document.getElementById("guided-content");
  const companiesById = new Map(companies.map(company => [company.id, company]));
  const teams = new Map(companies.map(company => [company.id, people.filter(person => person.company === company.id)]));
  const portraits = people.filter(person => person.portrait && !person.avatar);
  const key = (...parts) => "guided:" + parts.join(":");
  const rank = (id, now) => reviewRank(records()[id], now);

  function show(heading, ...nodes) {
    const focus = element("h3", heading);
    focus.tabIndex = -1;
    content.replaceChildren(focus, ...nodes);
    focus.focus();
    dialog.scrollTop = 0;
  }

  function profile(entry, description) {
    const card = element("article", "", "study-card guided-profile");
    const details = element("div");
    details.append(element("h4", entry.name), element("p", description), source(entry.source));
    appendUcpEvidence(details, entry.ucp);
    card.append(picture(entry, ""), details);
    return card;
  }

  function teamCards(company) {
    const team = teams.get(company.id);
    const cards = element("div", "", "study-cards");
    cards.append(...team.map(person => profile(person, person.role)));
    if (!team.length) cards.append(element("p", "This company has no people profiles in the directory yet."));
    return cards;
  }

  function quiz(questions, finish, index = 0, score = 0) {
    const item = questions[index];
    const options = element("div", "", "answers");
    const feedback = element("div", "", "feedback");
    feedback.hidden = true;

    for (const choice of shuffled(item.choices)) {
      const button = control(choice.label, () => {
        const correct = choice.id === item.correct;
        recordAnswer(records(), item.id, correct);
        for (const option of options.children) option.disabled = true;
        button.classList.add(correct ? "correct" : "incorrect");
        feedback.hidden = false;
        feedback.append(
          element("strong", correct ? "Correct" : "Review this answer"),
          element("p", item.explanation),
          source(item.source)
        );
        appendUcpEvidence(feedback, item.ucp);
        const next = control(index + 1 === questions.length ? "See results" : "Continue", () => {
          if (index + 1 === questions.length) finish(score + Number(correct));
          else quiz(questions, finish, index + 1, score + Number(correct));
        }, "primary");
        feedback.append(next);
        next.focus();
      }, "answer");
      if (choice.logo) button.prepend(picture(choice, ""));
      options.append(button);
    }

    const nodes = [element("p", "Question " + (index + 1) + " of " + questions.length, "guided-status")];
    if (item.image) nodes.push(picture(item.image, "Quiz portrait"));
    if (item.clue) nodes.push(element("p", item.clue, "guided-clue"));
    show(item.prompt, ...nodes, options, feedback);
  }

  function productQuestion(company, scope) {
    const others = companies.filter(other => other.id !== company.id);
    const related = others.filter(other => other.group === company.group);
    const alternatives = [...shuffled(related), ...shuffled(others.filter(other => other.group !== company.group))];
    return {
      id: key(scope, company.id, "product"),
      prompt: "What does " + company.name + " do?",
      correct: company.id,
      choices: [company, ...alternatives.slice(0, 3)].map(({ id, description }) => ({ id, label: description })),
      explanation: company.description,
      source: company.source,
      ucp: company.ucp,
    };
  }

  function personQuestion(person, company) {
    const otherPeople = portraits.filter(other => other.group === person.group && other.id !== person.id);
    return {
      id: key("company", company.id, person.id),
      prompt: "Who is this person from " + company.name + "?",
      image: person,
      correct: person.id,
      choices: [person, ...shuffled(otherPeople).slice(0, 3)].map(({ id, name }) => ({ id, label: name })),
      explanation: person.name + " is " + person.role + " at " + company.name + ".",
      source: person.source,
    };
  }

  function results(score, count, back) {
    show("Review complete", element("p", score + " of " + count + " correct."),
      control("Choose another lesson", back, "primary"));
  }

  function companyLesson(company, refresher = false) {
    const team = teams.get(company.id);
    const questions = [productQuestion(company, "company"), ...team.filter(person =>
      portraits.includes(person)
    ).map(person => personQuestion(person, company))];
    const start = () => quiz(questions, score => results(score, questions.length, companyMenu));
    if (refresher) {
      show(company.name, picture(company, company.name + " logo"),
        control("Start recall quiz", start, "primary"),
        control("Review product and team", () => companyLesson(company)));
      return;
    }
    show(company.name, profile(company, company.description), element("h4", "People in the directory"),
      teamCards(company), control("Start recall quiz", start, "primary"));
  }

  function companyMenu() {
    const now = Date.now();
    const sorted = [...companies].sort((a, b) => {
      const coverage = Number(teams.get(b.id).length > 0) - Number(teams.get(a.id).length > 0);
      return coverage || rank(key("company", a.id, "product"), now) - rank(key("company", b.id, "product"), now)
        || a.name.localeCompare(b.name);
    });
    const select = element("select");
    select.id = "guided-company";
    for (const company of sorted) {
      const count = teams.get(company.id).length;
      const option = element("option", company.name + " (" + count + (count === 1 ? " profile)" : " profiles)"));
      option.value = company.id;
      select.append(option);
    }
    const label = element("label", "Choose a company", "guided-select");
    label.append(select);
    show("Company by company", label, control("Open lesson", () => {
      const company = companiesById.get(select.value);
      companyLesson(company, Boolean(records()[key("company", company.id, "product")]?.box > 1));
    }, "primary"));
  }

  function comparisonLesson(lesson) {
    const group = Object.keys(lesson.scenarios).map(id => companiesById.get(id));
    const cards = element("div", "", "study-cards");
    const choices = group.map(company => ({ ...company, label: company.name }));
    const questions = [];
    for (const company of group) {
      const team = teams.get(company.id);
      const card = element("div", "", "guided-comparison");
      card.append(profile(company, company.description));
      card.append(element("p", team.length ? team.map(person => person.name + " · " + person.role).join(" / ")
        : "No people profiles in the directory yet."));
      cards.append(card);

      questions.push({
        id: key("compare", company.id, "product"),
        prompt: "Which company best fits this use case?",
        clue: lesson.scenarios[company.id],
        choices,
        correct: company.id,
        explanation: company.name + ". " + company.description,
        source: company.source,
        ucp: company.ucp,
      });
      const person = shuffled(team.filter(entry => portraits.includes(entry)))[0];
      if (person) questions.push({
        id: key("compare", person.id, "company"),
        prompt: "Match " + person.name + " to a company and logo.",
        image: person,
        choices,
        correct: company.id,
        explanation: person.name + " is " + person.role + " at " + company.name + ". " + company.description,
        source: person.source,
      });
    }
    show(lesson.name, element("p", lesson.focus), cards, control("Start comparison quiz", () =>
      quiz(shuffled(questions), score => results(score, questions.length, comparisonMenu)), "primary"));
  }

  function comparisonMenu() {
    const list = element("div", "", "answers");
    for (const lesson of comparisons) {
      const names = Object.keys(lesson.scenarios).map(id => companiesById.get(id).name);
      const button = control(lesson.name, () => comparisonLesson(lesson), "secondary mode-card");
      button.append(element("small", names.join(" · ")));
      list.append(button);
    }
    show("Compare companies", list);
  }

  function meeting(deck, index, focusFields = null) {
    const person = deck[index];
    const company = companiesById.get(person.company);
    const answers = { name: person.name, company: company.name, role: person.role, product: company.description };
    const fields = focusFields || meetingFields;
    const cues = fields.map(([, label]) => label.toLowerCase());
    const scenario = fields.some(([field]) => field === "product")
      ? "You meet this person at a consortium event. Recall their " + cues.join(", ") +
        ". What use case would you bring up with their team?"
      : "You meet this person at a consortium event. Recall their " + cues.join(", ") + ".";
    const reveal = control("Reveal and rate", () => {
      const form = element("form", "", "guided-ratings");
      for (const [field, label] of fields) {
        const group = element("fieldset");
        group.append(element("legend", label));
        group.append(element("p", answers[field]), source(field === "product" ? company.source : person.source));
        for (const [value, text] of [["remembered", "Remembered"], ["missed", "Missed"]]) {
          const option = element("label", "", "guided-rating");
          const input = element("input");
          input.type = "radio";
          input.name = field;
          input.value = value;
          input.required = true;
          option.append(input, document.createTextNode(text));
          group.append(option);
        }
        form.append(group);
      }
      const save = element("button", index + 1 === deck.length ? "Finish practice" : "Save and continue", "primary");
      save.type = "submit";
      form.append(save);
      form.addEventListener("submit", event => {
        event.preventDefault();
        const ratings = new FormData(form);
        for (const [field] of fields) {
          recordAnswer(records(), key("meeting", person.id, field), ratings.get(field) === "remembered");
        }
        if (index + 1 === deck.length) show("Practice complete", element("p", "Your recall ratings were saved."),
          control("Start another session", meetingMenu, "primary"));
        else nextMeeting(deck, index + 1);
      });
      show("Rate what you recalled", picture(person, ""), form);
    }, "primary");

    show("Introduction " + (index + 1) + " of " + deck.length, picture(person, "Quiz portrait"),
      element("p", scenario, "guided-clue"), reveal);
  }

  function nextMeeting(deck, index) {
    const person = deck[index];
    const pending = meetingFields.filter(([field]) => {
      const record = records()[key("meeting", person.id, field)];
      return !record || record.due <= Date.now();
    });
    meeting(deck, index, pending.length ? pending : null);
  }

  function meetingMenu() {
    const now = Date.now();
    const priority = person => Math.min(...meetingFields.map(([field]) => {
      const id = key("meeting", person.id, field);
      return records()[id]?.box === 1 ? -1 : rank(id, now);
    }));
    const deck = shuffled(portraits).sort((a, b) => priority(a) - priority(b)).slice(0, 5);
    show("Practice meeting people", element("p", "Recall each answer before revealing it. Future sessions prioritize details that are due or that you missed."),
      control("Start practice", () => nextMeeting(deck, 0), "primary"));
  }

  const menus = { company: companyMenu, compare: comparisonMenu, meeting: meetingMenu };
  for (const button of document.querySelectorAll("[data-guided]")) {
    button.addEventListener("click", () => {
      title.textContent = button.querySelector("strong").textContent;
      dialog.showModal();
      menus[button.dataset.guided]();
    });
  }
}
