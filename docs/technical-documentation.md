# Technical Documentation — Assignment 4

## 1. Project Overview

This project is a personal portfolio website built with HTML, CSS, and JavaScript. It extends Assignment 3 with an interactive data-processing demonstration, responsive design refinements, additional error handling, and deployment through GitHub Pages.

The website contains four main sections:

- **About:** introduces my background and interests.
- **Projects:** displays manual project cards and public GitHub repositories.
- **Data Pipeline:** demonstrates how unstructured text becomes structured records and summary insights.
- **Contact:** provides a demonstration form with client-side validation.

The website does not require a framework, database, backend server, or build process.

The contact form does not send messages. The pipeline uses fictional sample data and predefined rules rather than an AI model.

## 2. Project Structure

| File or Folder | Purpose |
|---|---|
| `index.html` | Defines the page structure, project controls, manual cards, pipeline samples, forms, and footer. |
| `css/styles.css` | Defines themes, responsive layouts, controls, cards, pipeline tables and charts, and animations. |
| `js/script.js` | Handles project controls, API requests, caching, validation, saved preferences, the timer, and pipeline processing. |
| `assets/images/` | Contains the ANPR and ETL project images. |
| `README.md` | Describes the website, live link, local setup, features, and AI use. |
| `docs/technical-documentation.md` | Explains implementation, deployment, testing, limitations, and visitor instructions. |
| `docs/ai-usage-report.md` | Records AI assistance and the required declaration. |
| `presentation/` | Contains the presentation slides (`slides.pdf`) and the demo video (`demo-video.mp4`). |
| `.gitignore` | Excludes files that should not be committed, including AI evidence folders and ZIP files. |

## 3. Layout and Design

### 3.1 Responsive Layout

The website uses CSS Grid and Flexbox.

| Screen condition | Layout behavior |
|---|---|
| Below 600px | Project controls are stacked. |
| 600px and above | Category filters span the toolbar width; the remaining controls use two columns. |
| 768px and above | Project cards use two columns. |
| 1024px and above | The introduction becomes a sidebar beside the main content. |
| Desktop width with height at or below 800px | The sidebar scrolls normally instead of staying sticky. |
| Below 400px | Pipeline stages and metrics use one column; pipeline buttons fill the available width. |
| 400px to below 1400px | Pipeline stage indicators use two columns. |
| 1400px and above | Pipeline stage indicators use four columns. |

Long project names and sample text can wrap. The structured-records table has its own horizontally scrollable container.

Buttons, project dropdowns, and navigation links have a minimum height of 44px.

### 3.2 Themes

CSS custom properties define background, surface, text, accent, border, and shadow colors.

The dark theme is the default. The light theme is activated through `data-theme="light"` on the body.

The selected theme is stored in local storage when available. The pipeline uses the same theme variables as the rest of the website.

### 3.3 Navigation and Footer

Navigation links scroll to the About, Projects, Data Pipeline, and Contact sections.

The footer contains the portfolio owner's name and a Back to top link. It is inside the main content area so it does not become an extra column in the desktop layout.

### 3.4 Accessibility and Motion

The implementation includes:

- Labels for form fields and dropdowns.
- Visible keyboard focus.
- Status messages for loading, filtering, validation, and pipeline progress.
- `aria-pressed` on theme and category controls.
- `aria-current="step"` on the active pipeline stage.
- Alternative text for project images.
- Table headers and a caption for structured records.
- Reduced-motion handling.

The About section appears without a reveal animation. Later sections and manual project cards use reveal effects.

Reveal movement uses `translate`, while hover movement uses `transform`, preventing the two effects from replacing one another.

## 4. GitHub API Integration

### 4.1 Purpose and Endpoint

The website loads public repositories for `s202340310`.

The first request uses:

```text
https://api.github.com/users/s202340310/repos?sort=updated&direction=desc&per_page=100&page=1
```

The request uses `fetch()` and the `application/vnd.github+json` Accept header. No API token is included in the frontend.

The loader checks the response's `Link` header and requests additional pages when necessary.

### 4.2 Repository Cards

Each repository card displays:

- A repository name linked to GitHub.
- A description, with fallback text when unavailable.
- Its main language, with fallback text when unavailable.
- Its star count.

Repository creation dates are stored for sorting. Levels are assigned through the `repositoryLevels` map.

API text is inserted using `textContent`, so it is not interpreted as HTML.

### 4.3 Loading and Failure Handling

The loader provides:

- A loading message.
- A successful repository count.
- An empty-account message.
- Network-failure and timeout messages.
- A specific message for a missing GitHub profile.
- Validation of the response structure.
- A Retry button.
- A retry cooldown when GitHub rate-limits requests.

An `AbortController` limits the complete fetch operation, including pagination, to 15 seconds.

A loading flag prevents overlapping requests. The `finally` block clears the timeout, resets the loading state, and reapplies project controls.

The no-match message is hidden while GitHub repositories are loading.

### 4.4 Caching

Successful results are cached in local storage for 15 minutes.

The cache stores only the fields needed for display and sorting. Its timestamp and structure are checked before use.

Expired or invalid cached data causes a normal fetch. Failed requests are not cached.

Cache expiry does not trigger an automatic background update; fresh data is requested on a later loading attempt.

## 5. Project Filtering, Sorting, and Levels

`updateProjects()` combines three visibility conditions:

1. The card matches the selected category.
2. Its displayed text contains the search term.
3. It matches the selected level.

Search text is trimmed and converted to lowercase.

The categories are All Projects, Computer Vision, Data Engineering, and GitHub Repositories.

Sorting supports:

| Option | Behavior |
|---|---|
| Newest first | Orders by date, newest first. |
| Oldest first | Orders by date, oldest first. |
| Name A–Z | Orders alphabetically, with numeric comparison for numbers in names. |

Manual cards use their assigned `data-date` values. GitHub cards use repository creation dates.

Missing or invalid dates go last in either date order. Equal dates are resolved alphabetically.

Existing cards are moved using a `DocumentFragment` rather than rebuilt.

Manual project levels are stored in HTML. GitHub levels are assigned manually in JavaScript. Repositories without an assigned level appear only under All levels.

Category and sort selections are saved. Search text and the selected level are not.

## 6. Innovation: Interactive Data Pipeline

### 6.1 Purpose

The From Text to Insights feature reflects my interest in data engineering and connects to my X.com ETL project.

It demonstrates a small processing workflow entirely in the browser:

```text
Raw text → Cleaned text → Structured records → Insights
```

The feature does not connect to X.com, run a trained model, or process real student feedback. The structured records remain in browser memory rather than being loaded into a database.

### 6.2 Raw Samples

The initial HTML contains six fictional student posts.

They include:

- Inconsistent capitalization.
- Extra whitespace.
- Links.
- Hashtags.
- One repeated post.

JavaScript reads the sample text from the HTML before replacing the output area. This avoids maintaining a separate copy of the samples in JavaScript.

### 6.3 Cleaning

`cleanPost()`:

1. Removes HTTP and HTTPS links.
2. Removes hashtag symbols before word characters while preserving the hashtag text.
3. Converts text to lowercase.
4. Collapses repeated whitespace.
5. Trims leading and trailing whitespace.

`cleanPosts()` removes empty results and uses a `Set` to deduplicate the cleaned strings.

With the supplied samples, six original posts become five unique cleaned posts.

### 6.4 Structured Records

Each cleaned post becomes an object containing:

| Field | Meaning |
|---|---|
| `id` | Sequential record number. |
| `text` | Cleaned post text. |
| `topics` | An array of matching topic labels. |
| `sentiment` | Positive, Negative, or Neutral according to keyword scoring. |

Topic rules are:

| Topic | Keywords |
|---|---|
| AI | `ai`, `artificial intelligence` |
| Python | `python` |
| Data | `data`, `etl` |

A post can match more than one topic. Unmatched posts receive Other.

The sentiment rules add one point for each positive-keyword occurrence and subtract one point for each negative-keyword occurrence.

| Group | Keywords |
|---|---|
| Positive | `amazing`, `loved`, `helpful`, `great` |
| Negative | `confusing`, `boring`, `difficult`, `bad` |

A positive score produces Positive, a negative score produces Negative, and zero produces Neutral.

Neutral therefore means a zero keyword score, not a verified absence of opinion.

### 6.5 Insights

The final stage calculates:

- Original post count.
- Unique record count.
- Duplicate count.
- Number of topic groups.
- Posts by topic.
- Posts by sentiment label.

The charts use HTML and CSS bars. No chart library is required.

Bar widths represent each count as a share of unique records. Topic totals can exceed the record count if posts match multiple topics.

For the supplied samples, the expected results are:

| Result | Value |
|---|---:|
| Original posts | 6 |
| Unique records | 5 |
| Duplicates removed | 1 |
| Topic groups | 3 |
| AI posts | 1 |
| Python posts | 2 |
| Data posts | 2 |
| Positive posts | 3 |
| Neutral posts | 1 |
| Negative posts | 1 |

### 6.6 Controls and Error Handling

Next advances through the stages. Start over clears processed data and restores the original samples.

The active stage is identified visually and through `aria-current`. Completed stages receive a separate style.

Next is disabled after the final stage, and keyboard focus moves to Start over. Resetting moves focus back to Next.

If no sample text exists, the feature shows an explanatory message and keeps its controls disabled. If cleaning removes all usable content, it explains the problem and allows a reset.

## 7. Contact Form

The contact form performs client-side validation only.

| Field | Validation |
|---|---|
| Name | Must contain at least two letters, including letters from languages such as Arabic. |
| Email | Must pass the browser's email check and contain a dot separating non-empty domain parts. |
| Message | Must contain at least 10 Unicode code points after trimming. |

Errors appear beside their fields, and invalid fields receive `aria-invalid`.

The character counter uses the same trimmed length as validation. Combined emoji can contain multiple Unicode code points.

The submit button is disabled until the inputs are valid. Submission checks the fields again.

A valid submission resets the form and displays a confirmation explicitly stating that the demo does not send email.

## 8. State Management and Timer

### 8.1 Local Storage

| Key | Stored information |
|---|---|
| `portfolio-theme` | Theme preference. |
| `portfolio-visitor-name` | Visitor's name. |
| `portfolio-project-preferences` | Category and sort selections. |
| `portfolio-github-cache-v1-s202340310` | Repository cache and timestamp. |

Storage operations use `try/catch`.

If storage access or writing fails, a notice explains that some preferences or cached data may not survive a refresh. Controls can still work during the current page view.

Invalid saved JSON falls back to normal defaults or a new API request without being reported as blocked storage.

### 8.2 Visitor Name and Cancel

The visitor-name form is separate from the contact form. It requires a non-empty trimmed name and has a 50-character HTML limit.

On the first visit, a form asks for a name. After saving, the form is hidden and a welcome message appears with a Change name button.

Clicking Change name:

1. Shows the editing form.
2. Hides the Change name button.
3. Shows the Cancel button (`#cancel-visitor-name`).
4. Fills the input with the saved name.
5. Focuses the input and selects the name so it can be replaced easily.

Clicking Cancel:

1. Hides the editing form.
2. Shows the Change name button again.
3. Hides the Cancel button.
4. Restores the saved name in the input.
5. Clears any previous validation error.

`showVisitorGreeting()` hides the Cancel button whenever the normal greeting is displayed. The CSS hidden-state rule includes `#cancel-visitor-name[hidden]` so the button stays hidden when it should. A visitor can start changing the name and leave at any time without saving or losing the previously saved name.

### 8.3 Visible-Tab Timer

The timer uses `performance.now()` to measure elapsed visible time.

A one-second interval updates the display. Timing pauses when the document becomes hidden and resumes when it becomes visible.

The implementation also handles `pagehide` and `pageshow` for navigation and page restoration.

Refreshing resets the timer. It measures tab visibility, not actual visitor attention.

## 9. Performance

### 9.1 Implemented Measures

- JavaScript loads with `defer`.
- GitHub responses are cached for 15 minutes.
- Only required repository fields are cached.
- Existing project cards are reused during filtering and sorting.
- GitHub loading applies project controls once in its completion block.
- Images include dimensions, lazy loading, and asynchronous decoding.
- The ANPR image uses WebP; the ETL image uses JPEG.
- The timer pauses its interval while the tab is hidden.
- Reveal observers stop watching elements after they become visible.
- The About section is not hidden behind a reveal animation.
- Color, border, and shadow changes are immediate rather than animated.
- The pipeline uses native DOM methods and CSS charts.

### 9.2 Image Sizes

| Image | File size |
|---|---:|
| `anpr.webp` | 7,414 bytes |
| `etl.jpg` | 25,462 bytes |

### 9.3 Lighthouse Results

I ran Lighthouse in Chrome DevTools, and it recorded:

| Category | Score |
|---|---:|
| Performance | 99 |
| Accessibility | 100 |
| Best Practices | 96 |
| SEO | 100 |

| Metric | Result |
|---|---:|
| First Contentful Paint | 1.3 seconds |
| Largest Contentful Paint | 1.4 seconds |
| Total Blocking Time | 110 ms |
| Cumulative Layout Shift | 0 |
| Speed Index | 2.1 seconds |

These results came from one run and may vary between runs, devices, and browser extensions.

The report also contained:

- Browser-extension scripts contributing main-thread work.
- A console-error warning without the actual error text.
- A JavaScript minification opportunity of approximately 2 KiB.
- A 10-minute HTTP cache lifetime for hosted static resources.
- Non-composited animation warnings.

I changed the animated transition properties to address the animation warnings.

A 100 accessibility score does not replace manual accessibility testing.

## 10. Deployment

The website is published through GitHub Pages:

[Live portfolio](https://s202340310.github.io/202340310-ABDALLAH-ALMOGBEL-assignment4/)

GitHub Pages serves the static HTML, CSS, JavaScript, and image files. The browser makes the GitHub API request directly.

There is no backend deployment or package build step.

The project uses relative asset paths:

```text
css/styles.css
js/script.js
assets/images/anpr.webp
assets/images/etl.jpg
```

These paths resolve within the repository's published URL.

For the root-folder publishing setup, `index.html`, `css/`, `js/`, and `assets/` belong at the repository's top level.

The publishing steps used for this project are:

1. Open the repository's Settings → Pages.
2. Select Deploy from a branch.
3. Select `main` and `/(root)`.
4. Save and check the deployment result.
5. Open the published URL and verify the page and its resources.

## 11. Testing and Review

### 11.1 Manual Testing

I read every AI-generated change before using it and tested the website in : -published website -integrated browser -browser through html file.

| Feature | What I checked |
|---|---|
| Data pipeline | I stepped through every stage with Next and used Start over. Each stage displayed correctly and the results matched Section 6.5. |
| Project controls | I used the category filter, search, sorting, and level selection, alone and together, and the visible projects updated correctly. |
| Visitor name | I saved a name, used Change name and Cancel, and refreshed the page. Cancel kept the previously saved name, and the saved name was restored after the refresh. |
| Contact form | I tested empty, invalid, and valid input. Errors appeared, the submit button stayed disabled until the input was valid, and a valid submission showed the confirmation. |
| GitHub cards and errors | The repository cards loaded and displayed correctly. With the network turned off, the page showed an error message instead of breaking. [If you tested Retry, add: "Turning the network back on and selecting Retry loaded the repositories."] || Theme and timer | The theme switch worked and the timer counted. |
| Console | No errors appeared in the Console during these checks. |

Delete any row for something you did not test, and describe the results you actually saw.

### 11.2 Automated Checks

A Node.js syntax check passed on the reviewed JavaScript. Literal `getElementById()` references matched the HTML IDs, and no duplicate HTML IDs were found. These checks do not replace manual testing.

### 11.3 Not Tested

I did not test the website in other browsers or on physical phones and tablets. I also did not test the timer pausing while the tab is hidden.
## 12. Short User Guide

| Feature | How to use it |
|---|---|
| Navigation | Select About, Projects, Data Pipeline, or Contact to move to that section. |
| Theme | Select the moon/sun button to switch themes. The choice is remembered when storage is available. |
| Visitor greeting | Enter a name and select Save name. Select Change name to edit it, then Save name to keep the new name or Cancel to leave without saving. |
| Project categories | Choose a category to narrow the displayed projects. |
| Search | Type a word from a project's displayed text. Clear the field to remove the search condition. |
| Sorting | Choose Newest first, Oldest first, or Name A–Z. |
| Project level | Choose All levels, Beginner, or Advanced. Unclassified repositories appear only under All levels. |
| GitHub cards | Select a repository title to open it on GitHub. If loading fails, read the message and use Retry when available. |
| Data pipeline | Select Next to clean the samples, create records, and display insights. Select Start over to reset. |
| Structured table | On narrow screens, scroll inside the table area to see additional columns. |
| Contact form | Enter a valid name, email, and message. Submission checks the input but does not send a message. |
| Visit timer | Read the header timer to see elapsed visible-tab time. |
| Footer | Select Back to top to return to the introduction. |

## 13. Known Limitations

- The contact form does not send email or save submissions.
- Email validation checks format, not whether an address exists.
- The pipeline uses fixed fictional samples; visitors cannot enter or upload a dataset.
- Pipeline cleaning and classification rules are designed for the supplied English samples.
- Sentiment rules do not understand context, negation, or sarcasm.
- The pipeline does not use machine learning, an AI API, or database storage.
- GitHub loading depends on network availability and API limits.
- Only public repositories are displayed.
- Cached repository information may be up to 15 minutes old.
- Repository levels are manually assigned.
- Local storage does not synchronize preferences across devices or browsers.
- Search text, selected level, and pipeline progress are not persisted.
- The timer measures tab visibility rather than active interaction.
- There is no service worker or guaranteed offline loading.
- Older browsers may lack JavaScript, CSS, or image-format support used by the site.
- Compatibility was checked only in the browsers and on the devices listed in Section 11.
- The Lighthouse console-error warning has not been traced to a specific cause.