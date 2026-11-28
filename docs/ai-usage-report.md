# AI Usage Report — Assignment 4

## Tools Used & Use Cases

### ChatGPT

- **Model:** GPT 6 Astra
- **Conversation date:** 2026-11-28

I used ChatGPT to:

- Read the Assignment 4 requirements and review my Assignment 3 portfolio.
- Plan the assignment in separate steps.
- Package an Assignment 4 starter folder without the old `.git` directory.
- Explain repository setup and GitHub Pages deployment.
- Suggest innovation ideas related to my interests in data and AI.
- Generate and explain an interactive text-processing pipeline.
- Suggest responsive design improvements while retaining the existing design.
- Review API failures, storage errors, empty data, and invalid input handling.
- Interpret the Lighthouse report I supplied.
- Review my uploaded HTML, CSS, and JavaScript for formatting, duplication, and unused code.
- Provide complete replacement code after the review.
- Suggest browser and device testing checklists and compatibility changes.
- Draft the README, technical documentation, and this AI usage report.
- Create and polish the presentation slides.

The pipeline uses predefined keyword rules. It does not run an AI model or call an AI service.

## Usage Log

C01 identifies the ChatGPT conversation. A01–A03 identify the AI-generated starting repository, the project as it was after all AI additions, and the AI-drafted documentation. They are not additional conversations.

| ID | Tool (model) | Date | Purpose | Files affected | What you changed and how you verified it |
|---|---|---|---|---|---|
| C01 | ChatGPT (GPT 6 Astra) | 2026-11-28 | Review the requirements and existing portfolio; plan the work; provide implementation guidance, code review, testing suggestions, and documentation drafts, and creation and polishing of the presentation slides | `index.html`, `css/styles.css`, `js/script.js`, `README.md`, `docs/`, `presentation/` | I read every change the AI gave me before using it. I made my own changes afterward (see A02) and checked the results as described in "My Verification". |
| A01 | ChatGPT (GPT 6 Astra) | 2026-11-28 | Starter repository: Assignment 3 files packaged into an Assignment 4 starter ZIP, excluding the old `.git` folder and adding the `presentation/` folder | Starter ZIP and `presentation/.gitkeep`; existing source and documentation were copied without modification | I used it as the starting point for the Assignment 4 repository and started a new Git history in the new repository. |
| A02 | ChatGPT (GPT 6 Astra) | 2026-11-28 | The project after all AI additions: the interactive pipeline, responsive and design polish, error-handling and storage-failure improvements, performance and animation changes, compatibility changes, and the complete reviewed HTML, CSS, and JavaScript | `index.html`, `css/styles.css`, `js/script.js` | I read the code and made my own changes afterward. I added a Cancel button to the visitor-name feature: a hidden `#cancel-visitor-name` button in `index.html`, a `cancelVisitorName` selector and click handler in `js/script.js`, and `#cancel-visitor-name[hidden]` in the hidden-state rule in `css/styles.css`. Change name now shows the form, hides the Change name button, shows Cancel, fills the input with the saved name, and selects it. Cancel hides the form, shows Change name again, restores the saved name, and clears any validation error. `showVisitorGreeting()` also hides Cancel. I checked the results as described in "My Verification". |
| A03 | ChatGPT (GPT 6 Astra) | 2026-11-28 | AI-generated drafts of the README, technical documentation, user guide, and this AI usage report, plus a short suggested explanation of the pipeline for a presentation | `README.md`, `docs/technical-documentation.md`, `docs/ai-usage-report.md` | I compared each statement with the running site and my code, added the Cancel behavior, my testing results, and the presentation files, and removed or changed anything that did not match what I built and tested. |
| A04 | ChatGPT (GPT 6 Astra) | 2026-11-28 | AI-created presentation slides, before my edits and polishing | `presentation/slides.pdf` | I reviewed the slides, edited the content so it matches my website and my own testing, added my own screenshots and wording, and checked that every statement is accurate before exporting `slides.pdf`. |
## Benefits & Challenges

### Benefits

- A step-by-step plan separated implementation, deployment, testing, documentation, and presentation work.
- The innovation ideas were connected to my interests in data engineering and AI.
- Explanations linked HTML elements, CSS classes, JavaScript processing, and browser storage.
- Small code changes were provided before complete replacement files were requested.
- The review identified repeated CSS rules, uneven indentation, unused stage attributes, and a duplicate project refresh.
- The Lighthouse discussion explained the supplied results, including extension activity, and separated measured results from suggested improvements.
- The documentation drafts covered the implementation and its limitations.

### Challenges

- Changes supplied across multiple messages needed careful integration.
- Early reviews used the original files, so the updated files had to be uploaded for a review of the combined code.
- Syntax checks did not show that every feature worked in a browser.
- Some browser-compatibility suggestions were optional and had to be separated from changes I actually applied.
- The Lighthouse report included a console-error warning without the underlying error details.
- The visitor-name feature had no way to leave the editing form without saving, so I added the Cancel button myself.
- Generated documentation needed review to avoid claiming tests, changes, or presentation work that had not been completed.

## Learning Outcomes

- Using an isolated function to keep pipeline variables separate from other page logic.
- Cleaning text, removing duplicates with a `Set`, and creating structured JavaScript objects.
- Grouping and counting records with a `Map`.
- Building tables and charts with native DOM methods and CSS.
- The limitations of keyword-based topic and sentiment rules.
- Handling API loading, timeouts, failed requests, and rate-limit cooldowns.
- Handling unavailable browser storage without disabling the page.
- Showing, hiding, and restoring interface states with the `hidden` attribute and click handlers, as in the visitor-name Cancel button.
- How CSS overrides work and how to consolidate duplicate rules.
- The difference between simulating a browser width and testing a different browser engine.
- Why one Lighthouse score does not prove performance everywhere.
- The difference between AI-assisted development and an application that actually uses an AI model.

## Responsible Use & Modifications

### Inherited Work

Assignment 4 builds on my Assignment 3 portfolio. The starter ZIP copied the existing website files without changing their contents. The new assistance in this conversation concerned Assignment 4 planning, additions, reviews, testing guidance, and documentation. Inherited features are not presented as newly developed Assignment 4 features.

### Review of AI Suggestions

The AI-generated code and documentation are identified as assisted work. I read every AI-generated change before using it, and I am responsible for checking the submitted implementation and making sure the documentation matches it.

### My Modifications

I made my own changes to the AI-generated code after all the AI additions:

- **HTML (`index.html`):** added a Cancel button with the ID `cancel-visitor-name`, hidden by default.
- **JavaScript (`js/script.js`):** added `cancelVisitorName` to select the new button. Clicking Change name shows the editing form, hides the Change name button, shows Cancel, fills the input with the saved name, and focuses and selects it. Clicking Cancel hides the form, shows Change name again, hides Cancel, restores the saved name in the input, and clears any previous validation error. `showVisitorGreeting()` now hides Cancel whenever the normal greeting is displayed.
- **CSS (`css/styles.css`):** added `#cancel-visitor-name[hidden]` to the hidden-state rule so the button stays hidden when it should.

Visitors can now start changing their name and cancel without saving or losing the previously saved name.

I also compared the AI-drafted README, technical documentation, and this report with my project and corrected anything that did not match what I built and tested.

### My Verification

During the conversation, ChatGPT reported a JavaScript syntax check and checks of literal HTML element references. These checks do not replace my own browser testing.

The Lighthouse report I supplied recorded:

| Category | Score |
|---|---:|
| Performance | 99 |
| Accessibility | 100 |
| Best Practices | 96 |
| SEO | 100 |

The report included browser-extension activity and a console-error warning. These results came from one run.

**Browsers and devices I tested:**  VS Code integrated browser, Chrome

**Features and failure cases I tested:** I opened the website in the browser and used the data pipeline, project controls (filter, search, sort, level), visitor name with Change name and Cancel, contact form, GitHub cards, theme switch, and timer. I also turned the network off to check the GitHub error handling. I kept the Console open and checked that it showed no errors.

### Understanding and Accurate Representation

The pipeline is described as a browser-based demonstration using fictional data and keyword rules. It is not described as a trained AI model, a real student-feedback dataset, or a production ETL service.

The contact form is described as a validation demonstration and does not claim to send messages.

I reviewed the submitted code and can explain how each feature works.

### Presentation AI Use

I used ChatGPT (GPT 6 Astra) to create and polish the presentation slides (`presentation/slides.pdf`). I reviewed the slides, edited the content so it matches my website and my own testing, and checked that every statement on them is accurate. I did not use AI for the speaking script, voice-over, or video editing. I recorded and edited the demo video myself.

## AI Evidence

The evidence ZIP is submitted separately on Blackboard and is not committed to the repository. It is named:

```text
202340310-AbdallahAlmogbel-assignment4-ai-evidence.zip
```

It contains:

```text
conversations/
  C01-chatgpt-conversation.pdf

artifacts/
  A01-assignment4-starter-original.zip
  A02-project-before-my-changes.zip
  A03-ai-documentation-original/
    README.md
    technical-documentation.md
    ai-usage-report.md
  A04-slides-original/
    (the AI-created slides before my edits)
```

- **A01** is the starter repository as the AI provided it.
- **A02** is the project as it was after all AI additions, before my own changes.
- **A03** contains the AI's original documentation drafts, before my edits.
- **A04** contains the AI-created slides before my edits. The final slides are in `presentation/slides.pdf` in the repository.

The conversation PDF contains the complete, unedited conversation. Files I supplied for review are not AI-generated artifacts.

## Declaration

> I declare that this report and the attached evidence document all of my AI use in this assignment, with complete and unedited conversations, and that I understand and can explain all the code I submitted. I understand that undeclared AI use or a false declaration will be treated as plagiarism according to KFUPM regulations.

- **Name:** Abdallah Almogbel
- **ID:** 202340310
- **Date:** 2026-11-28