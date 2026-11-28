# Portfolio Website — Assignment 3 (Advanced Functionality)

## Project Description

This is my personal portfolio website, built with plain HTML, CSS, and JavaScript. It builds on [Assignment 2](https://github.com/s202340310/202340310-ABDALLAH-ALMOGBEL-assignment2) by adding API integration, more advanced project controls, saved visitor preferences, and performance improvements.

The website has three sections: **About**, **Projects**, and **Contact**. It displays my manual project cards alongside public repositories fetched from GitHub.

## Features Added in Assignment 3

| Area | Feature |
|---|---|
| API integration | Fetches public GitHub repositories and displays them as project cards |
| Error handling | Loading message, empty-results message, friendly API errors, and a retry button with a rate-limit cooldown |
| Complex logic | Category filtering, live search, level selection, and sorting work together |
| Project sorting | Sorts projects by newest, oldest, or name A–Z |
| Conditional content | Shows projects based on the selected level and displays a matching-results message |
| Form validation | Checks name length, email format, and message length before enabling submission |
| Character counter | Displays the message length while typing |
| State management | Remembers the visitor’s name, category filter, sort order, and theme |
| Visit timer | Displays time spent with the tab visible and pauses when the tab is hidden |
| Performance | Caches GitHub results for 15 minutes and loads JavaScript using `defer` |
| Responsive design | Adjusts the layout for smaller screens and provides larger touch targets |
| AI assistance | See [`docs/ai-usage-report.md`](docs/ai-usage-report.md) |

## How to Use the Features

- **Theme:** click the 🌙 / ☀️ button to switch between dark and light themes. The website remembers the selection in the same browser.
- **Visitor name:** enter your name to display a welcome message. Use **Change name** to update it. The saved name is restored after refreshing.
- **Filter projects:** select All Projects, Computer Vision, Data Engineering, or GitHub Repositories.
- **Search projects:** type a keyword to search the text displayed on the cards.
- **Sort projects:** choose Newest first, Oldest first, or Name A–Z. Date sorting uses the assigned dates for manual projects and creation dates for GitHub repositories.
- **Project level:** choose All levels, Beginner, or Advanced. Repository levels are assigned manually in the JavaScript. Unclassified repositories appear only under All levels.
- **Combined controls:** category, search, level, and sorting work together. The category filter and sort order are remembered after refreshing.
- **GitHub repositories:** public repositories load automatically. If loading fails, a message explains the problem and a retry button appears. When GitHub rate-limits requests, the button waits for the cooldown to finish.
- **Contact form:** enter a name containing at least two letters, an email with a dot in its domain, and a message containing at least 10 characters. Leading and trailing whitespace is excluded from the message count. The submit button stays disabled until all fields are valid.
- **Visit timer:** the header shows time on the site in minutes and seconds. It pauses while the tab is hidden and resets after refreshing.
- **Navigation:** the About, Projects, and Contact links move to their matching sections.

The contact form is a demonstration. It validates the input and displays a confirmation but does not send email.

## Setup Instructions (Run Locally)

No package installation or build tools are needed.

1. Download the repository as a ZIP from GitHub and extract it.
2. Open the extracted project folder in VS Code.
3. Install the **Live Server** extension if it is not already installed.
4. Right-click `index.html` and choose **Open with Live Server**.
5. Open the local address provided by Live Server in your browser.

An internet connection is needed to fetch GitHub repositories when no valid cached results are available.

You can also serve the project using Python if it is installed. Open a terminal in the project folder and run:

```bash
python -m http.server 8000
```

Then open:

```text
http://localhost:8000
```

## Project Structure

```text
├── README.md
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── script.js
├── assets/
│   └── images/
├── docs/
│   ├── ai-usage-report.md
│   └── technical-documentation.md
└── .gitignore
```

## Technical Summary

- **HTML:** page content, navigation, manual project cards, project controls, visitor greeting, contact form, and timer.
- **CSS:** responsive layouts using Grid and Flexbox, theme colors, card styling, validation feedback, and animations.
- **JavaScript:** GitHub API requests, card creation, combined filtering and sorting, form validation, saved preferences, caching, and the visit timer.
- **GitHub API:** retrieves public repositories for `s202340310`. No API token is required.
- **Local storage:** stores the theme, visitor name, category filter, sort order, and cached repository data. Storage operations use `try/catch` so the features can still work if storage is unavailable.
- **Caching:** successful GitHub results are reused for 15 minutes. Once the cache expires, the next load fetches fresh data.
- **Accessibility:** labeled controls, visible keyboard focus, field error messages, status messages, and reduced-motion support.

More implementation details and testing information belong in [`docs/technical-documentation.md`](docs/technical-documentation.md).

## Known Limitations

- The contact form has no backend, so it does not send or save messages.
- Only public GitHub repositories are displayed.
- GitHub may temporarily rate-limit requests.
- Cached repository information may be up to 15 minutes old.
- Project levels are assigned manually rather than determined automatically.
- Saved preferences are specific to the browser and site address. They do not sync across devices.
- If browser storage is blocked, features still work during the current page view, but their saved values may not persist.
- Search text and the selected project level are not saved after refreshing.
- The visit timer measures visible-tab time, not whether the visitor is actively interacting.

## AI Use Summary

I used ChatGPT to plan the assignment and get code suggestions and explanations for GitHub API integration, combined project controls, local storage, contact-form validation, and the visit timer.

ChatGPT also helped review my JavaScript and CSS, identify a problem with the project-filter button selector, suggest performance improvements, interpret Lighthouse results, and draft documentation.

The detailed usage log, review and modification notes, and required declaration are documented in [`docs/ai-usage-report.md`](docs/ai-usage-report.md). Full conversations and intermediate AI-generated artifacts are submitted separately in the AI Evidence ZIP.