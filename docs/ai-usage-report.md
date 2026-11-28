# AI Usage Report — Assignment 3

## Tools Used & Use Cases

- **ChatGPT (model: GPT 6 Astra)**

I used ChatGPT to:

- Read the Assignment 3 requirements and review my Assignment 2 portfolio.
- Plan the work in separate steps.
- Package the existing Assignment 2 files into a starter ZIP without the `.git` folder.
- Generate code suggestions for GitHub API integration, loading messages, error handling, and retry behavior.
- Add sorting and level selection that work with the existing category filters and search.
- Add local storage for the visitor's name and project preferences.
- Extend contact-form validation and add a message counter.
- Add a timer that counts visible-tab time.
- Suggest image optimization and implement code suggestions for API caching and deferred script loading.
- Interpret my Lighthouse results.
- Review my JavaScript and CSS and provide complete replacement versions.
- Draft the README, technical documentation, and this AI usage report.



## Usage Log

All entries below belong to the same ChatGPT conversation. C01 records the conversation, while A01–A03 identify the main outputs produced within it.

## Usage Log

All entries below belong to the same ChatGPT conversation. C01 records the conversation, while A01–A03 identify the AI-generated files that I edited.

| ID | Tool (model) | Date | Purpose | Files affected | What you changed and how you verified it |
|----|--------------|------|---------|----------------|------------------------------------------|
| C01 | ChatGPT (GPT 6 Astra) | 2026-11-20 to 2026-11-21 | Read the requirements and original portfolio; plan, explain, generate, and review the Assignment 3 changes; discuss testing and documentation | `index.html`, `css/styles.css`, `js/script.js`, `README.md`, `docs/` | I read every change the AI gave me before using it. After each change I opened the site in VS Code's integrated browser and tried every new feature. I ran Lighthouse to check performance. I found and fixed one bug myself (see A01). |
| A01 | ChatGPT (GPT 6 Astra) | 2026-11-20 to 2026-11-21 | AI-generated JavaScript: GitHub API cards with loading and error handling, sorting, levels, saved visitor name and preferences, contact-form validation, timer, and the cleaned review version | `js/script.js` | I read the code and tested each feature in the integrated browser: GitHub cards load, the category filter, search, sort, and level selector work together, the saved name and preferences are restored after a refresh, the contact-form rules and submit button work, and the timer runs. I found a bug in the scroll-reveal animation and fixed it by changing the `IntersectionObserver` threshold from 0.12 to 0. I tested the animation again after the change. The artifact keeps the original 0.12 value. |
| A02 | ChatGPT (GPT 6 Astra) | 2026-11-21 | AI-generated draft of the technical documentation | `docs/technical-documentation.md` | I compared each statement with the running site and my code, completed the cut-off section 9.4, added the Testing and Known Limitations sections, and removed or changed anything that did not match what I built and tested. |
| A03 | ChatGPT (GPT 6 Astra) | 2026-11-21 | AI-generated draft of this AI usage report | `docs/ai-usage-report.md` | I filled in the model name, my verification, my modifications, and my understanding, and removed or changed anything that did not match what I really did. |

## Benefits & Challenges

### Benefits

- The step-by-step approach helped separate the assignment into manageable features.
- Code locations and full-file replacements made it easier to identify where changes belonged.
- Explanations connected HTML controls, CSS styles, JavaScript behavior, and saved state.
- The JavaScript review identified that unrelated buttons shared the project-filter selector.
- The image inspection showed that the original files were already small and that WebP did not reduce both images at the tested quality.
- The Lighthouse discussion helped prioritize heading structure and console errors.

### Challenges

- Changes were provided across several messages, so they needed to be integrated carefully.
- Shared CSS classes caused an unintended interaction between project filters and other buttons.
- The AI could not see my local changes unless I supplied the updated files.
- The scroll-reveal animation had a threshold problem that I had to find by testing and fix myself.
- Generated documentation needed review to avoid claiming changes or tests that had not actually been completed.

## Learning Outcomes

- How `fetch()` and `async/await` retrieve and display API data.
- Why API loading needs separate loading, success, empty, and error states.
- How category, search, and level conditions can be combined before displaying projects.
- How sorting uses project names and dates, including fallback behavior for missing dates.
- How `data-*` attributes connect HTML cards to JavaScript logic.
- How local storage persists information and why storage operations need `try/catch`.
- How a timestamp gives cached API data an expiration time.
- How form validation controls field errors and the submit button.
- Why `textContent` is appropriate for displaying names and API text.
- How visibility events pause a timer while a tab is hidden.
- Why selector scope matters when different controls share styling classes.
- How the `IntersectionObserver` threshold decides when an element is revealed.
- Why Lighthouse results do not replace testing in different browsers and on real devices.

## Responsible Use & Modifications

This assignment builds on my Assignment 2 portfolio. The inherited code is separate from the new assistance recorded in this report.

The starter ZIP copied the existing files without changing the code. Later responses provided AI-generated snippets and complete replacement files. The generated code and documentation are AI-assisted material, and this report does not describe them as entirely self-written.

### My review and modifications

I read every piece of AI-generated code before using it. I did not copy the generated documentation directly: I compared it with my real project and corrected anything that did not match. I found and fixed one bug myself, in the scroll-reveal animation, by changing the `IntersectionObserver` threshold from 0.12 to 0.

### My verification

I tested every new feature by opening the site in VS Code's integrated browser and using it. I checked the GitHub repository cards, category filters, search, sorting, level selector, saved visitor name, saved preferences after a refresh, contact-form validation and submit button, message counter, visit timer, and theme switch.

I also ran Lighthouse (mobile) for performance. The scores were Performance 98, Accessibility 98, Best Practices 96, and SEO 100. These scores come from one run. I did not test the site in other browsers or on physical devices.

### My understanding

I reviewed all of the code and documentation in this report, and I can explain how each feature works.

## AI Evidence

The evidence ZIP is submitted separately on Blackboard and is not committed to the repository. It is named `202340310-AbdallahAlmogbel-assignment3-ai-evidence.zip` and contains:

```
conversations/
  C01-chatgpt-conversation.pdf

artifacts/
  A01-feature-code-original.txt
  A02-optimization-and-review-original.txt
  A03-documentation-original.md
```

Each artifact contains the original AI outputs, in order, before my edits. The original Assignment 2 ZIP and the code files I uploaded for review are included as labeled inputs, not as AI-generated artifacts.

## Declaration

> I declare that this report and the attached evidence document all of my AI use in this assignment, with complete and unedited conversations, and that I understand and can explain all the code I submitted. I understand that undeclared AI use or a false declaration will be treated as plagiarism according to KFUPM regulations.

- **Name:** Abdallah Almogbel
- **ID:** 202340310
- **Date:** 2026-11-21