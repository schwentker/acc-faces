# ACC Faces

An unofficial browser quiz for learning who builds agentic commerce and what the companies in Basis Theory’s Agentic Commerce Consortium do.

[Play ACC Faces](https://schwentker.github.io/acc-faces/)

## Play

- **Mixed** alternates company and portrait questions.
- **People** asks you to match a portrait to its name or link a person with a public avatar to their company. The deck includes founders, CEOs, and developer-relations staff.
- **Companies** shows a company name and logo with four one-sentence descriptions. Pick the description that best fits the company.

Each round has 12 questions. People questions feature equal numbers of women and men. Portrait questions draw all four choices from the same group. On a keyboard, press **1–4** to answer. You can skip a question, open the source after each answer, or retry missed questions at the end of a round.

## Run locally

```sh
npm run dev
```

Open [localhost:8000](http://localhost:8000). **Directory and review** opens a searchable reference for companies and people. **Study Mode** offers people and company flashcards. The six people review modes cover portraits, roles, facts, current work, and schools. Facts, current work, and schools are available for profiles with published details. Quiz answers and flashcard ratings save review progress in the browser.

The dev command uses Python 3. The game uses static HTML, CSS, and JavaScript and needs no build step, account, or API key. GitHub Pages serves the root of `main`.

## Sources and coverage

[The official consortium roster](https://basistheory.ai/consortium) establishes membership. [Basis Theory’s founding announcement](https://www.prnewswire.com/news-releases/basis-theory-forms-agentic-commerce-consortium-publishes-white-paper-setting-standards-for-agentic-commerce-302559841.html) establishes the founding members.

The company deck covers all 61 roster entries, including the eight founding members. The people deck covers members with a publicly sourced role and portrait or profile avatar. The game’s **Sources & coverage** panel and `data.mjs` link to the individual sources. Roles were checked on December 3, 2026.

Company marks and portraits are credited to their published sources. Space Grotesk is bundled under the [SIL Open Font License](assets/space-grotesk-OFL.txt).

### Guided study

- **Company by company** covers every company and uses the directory’s people profiles where available. After a correct product answer, reopening a lesson offers a recall quiz first.
- **Compare companies** provides five lessons on related products and includes logo and people matching.
- **Practice meeting people** asks you to recall a name, company, role, and product talking point. Each rating is saved independently so missed details can come up first in future sessions.
