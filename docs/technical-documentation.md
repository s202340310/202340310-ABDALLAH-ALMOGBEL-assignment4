# Technical Documentation — Assignment 3

## 1. Project Overview

This project is a personal portfolio website built with HTML, CSS, and JavaScript. It extends Assignment 2 with GitHub API integration, combined project controls, additional form validation, saved visitor information, and performance improvements.

The website keeps the About, Projects, and Contact sections. The Projects section displays the original manual project cards alongside public repositories loaded from GitHub.

The website does not require a framework, database, or build process. The contact form remains a demonstration: it validates input but does not send email or store submissions.

## 2. Project Structure

| File or Folder | Purpose |
|---|---|
| `index.html` | Contains page content, navigation, manual project cards, project controls, visitor-name form, contact form, and timer. |
| `css/styles.css` | Controls themes, responsive layouts, cards, form feedback, controls, and animations. |
| `js/script.js` | Handles API requests, caching, project controls, validation, saved preferences, visitor greeting, and timer. |
| `assets/images/` | Contains the images used by the manual project cards. |
| `README.md` | Describes the website, its features, local setup, and AI use. |
| `docs/technical-documentation.md` | Explains implementation, testing, and limitations. |
| `docs/ai-usage-report.md` | Records AI use and the required declaration. |
| `.gitignore` | Excludes files that should not be committed, including AI evidence folders and ZIP files. |

## 3. Layout and Design

### 3.1 Page Structure

The website contains three main sections:

- **About:** introduces the portfolio owner and areas of interest.
- **Projects:** displays manual projects and GitHub repositories.
- **Contact:** provides a form with client-side validation.

The header also contains the theme switcher, visitor greeting, navigation, and visible-tab timer.

### 3.2 Responsive Layout

CSS Grid and Flexbox control the layout.

- Below 600 pixels, the project controls are stacked.
- At 600 pixels and above, category buttons and search each occupy a full row. Sort and level selectors share the next row.
- At 768 pixels and above, project cards use two columns.
- At 1024 pixels and above, the header becomes a sidebar beside the main content.
- On desktop-width screens no more than 700 pixels tall, the sidebar stops being sticky so it can scroll normally.

Controls and layout children use minimum-width rules to reduce horizontal overflow. Long project names and visitor names can wrap.

Buttons, dropdowns, and navigation links have a minimum height of 44 pixels.

### 3.3 Themes and Animations

The dark and light themes use CSS custom properties.

The website retains card hover effects and scroll-reveal animations from Assignment 2. Reveal animations use `translate`, while hover effects use `transform`, so they do not overwrite each other.

The JavaScript skips reveal animations when reduced motion is requested or `IntersectionObserver` is unavailable. Revealed elements are no longer observed.

## 4. GitHub API Integration

### 4.1 Purpose

The Projects section retrieves public repositories for the GitHub account `s202340310` and displays them as cards matching the existing portfolio design.

The manual ANPR and X.com ETL Pipeline cards remain in the same grid.

### 4.2 Request and Pagination

The API request uses this endpoint:

```text
https://api.github.com/users/s202340310/repos?sort=updated&direction=desc&per_page=100&page=1
```

`loadGitHubRepositories()` uses `fetch()` with the `application/vnd.github+json` Accept header.

Each request asks for up to 100 repositories. The function checks the response's `Link` header for another page and continues when necessary.

The API initially returns repositories ordered by update time. After rendering, the portfolio applies the visitor's selected sort order.

No API token is included in the frontend.

### 4.3 Repository Cards

`createRepositoryCard(repo)` creates an article containing:

- A decorative code banner.
- A GitHub Repository label.
- The repository name linked to GitHub.
- Its description, or a fallback when no description is provided.
- Its main language, or a fallback when unavailable.
- Its star count.

API text is inserted using `textContent` rather than interpreted as HTML. Repository links open in a new tab with `noopener noreferrer`.

Each card receives these data attributes:

| Attribute | Purpose |
|---|---|
| `data-category` | Identifies the card as a GitHub repository. |
| `data-name` | Supplies the name used for alphabetical sorting. |
| `data-date` | Stores GitHub's `created_at` value for date sorting. |
| `data-level` | Stores the manually assigned level, or `unclassified`. |

### 4.4 Loading and Error Handling

The implementation provides:

- A loading message while repositories are requested.
- A message when the account has no public repositories.
- Friendly messages for network failures, unsuccessful responses, and timeouts.
- A Retry button after failure.
- A cooldown when GitHub rate-limits requests.

An `AbortController` limits the complete loading operation, including pagination, to 15 seconds.

For rate limits, the code checks the response status, relevant headers, and error message. It uses `retry-after` or `x-ratelimit-reset` when available. Otherwise, it waits 60 seconds.

The retry button displays the remaining cooldown and stays disabled until the wait ends.

A loading flag prevents overlapping requests. The `finally` block clears the timeout and resets the loading state, including when cached data is used.

## 5. Project Filtering, Sorting, and Levels

### 5.1 Combined Project Logic

`updateProjects()` handles category filtering, search, level selection, and sorting.

It queries the current cards each time so newly loaded GitHub cards are included.

A card is visible only when all three conditions are true:

1. It matches the selected category, or All Projects is selected.
2. Its displayed text contains the search term.
3. It matches the selected level, or All levels is selected.

Search input is trimmed and converted to lowercase. Card text is also converted to lowercase for comparison.

When no cards match, an empty-results message appears.

### 5.2 Category Buttons

The categories are:

- All Projects
- Computer Vision
- Data Engineering
- GitHub Repositories

Only elements matching `.filter-group [data-filter]` receive category-filter listeners.

This prevents other buttons using the `.filter-button` styling class, such as Retry and Change name, from accidentally changing the project filter.

The selected category button receives `aria-pressed="true"`.

### 5.3 Sorting

The sort dropdown supports:

| Option | Behavior |
|---|---|
| Newest first | Orders projects by date, newest first. |
| Oldest first | Orders projects by date, oldest first. |
| Name A–Z | Orders projects alphabetically by name. |

Manual cards store their dates in HTML using `data-date`. GitHub cards use repository creation dates.

Cards with missing or invalid dates go last in either date order. Equal dates are resolved alphabetically.

Name comparisons ignore letter case and use numeric comparison for numbers inside names.

The function moves existing cards into their sorted order using a `DocumentFragment`. It does not rebuild their contents.

### 5.4 Level Selection

The level selector provides All levels, Beginner, and Advanced.

Manual project levels are stored in HTML using `data-level`.

GitHub levels are assigned in the `repositoryLevels` map:

| Repository | Assigned level |
|---|---|
| `202340310-ABDALLAH_ALMOGBEL-assignment1` | Beginner |
| `202340310-ABDALLAH-ALMOGBEL-assignment2` | Advanced |

Repositories without an assignment are marked `unclassified` and appear only under All levels.

The level message includes the selected level and the number of cards matching all active controls.

## 6. Contact Form Validation

### 6.1 Validation Rules

| Field | Rule |
|---|---|
| Name | Must contain at least two letters. Letters from different languages, including Arabic, are supported. |
| Email | Must pass the browser's email validity check and contain a dot separating non-empty domain parts after `@`. |
| Message | Must contain at least 10 Unicode code points after trimming leading and trailing whitespace. |

Empty fields receive their own required-field messages.

The name check counts letters rather than total characters. For example, `A1` does not satisfy the two-letter requirement.

The email check evaluates format only. It does not verify that the address exists.

### 6.2 Error Messages and Submit State

The implementation retains the existing field-error paragraphs and styling.

Invalid fields receive `aria-invalid="true"`. Error messages update when the visitor types, commits a change, or leaves a field.

`updateContactState()` updates the character counter and disables the submit button unless every field is valid. This validity check does not display errors on untouched fields.

Submission validates every field again. If validation fails, the first invalid field receives focus.

After valid submission:

1. The form resets.
2. Field errors are cleared.
3. The counter returns to zero.
4. The submit button becomes disabled.
5. A confirmation explains that the demo does not send email.

### 6.3 Character Counter

The counter uses the same trimmed message length as validation.

`Array.from()` counts Unicode code points. Some combined emoji and characters with combining marks can contain more than one code point.

## 7. State Management

### 7.1 Local Storage

| Storage key | Stored information |
|---|---|
| `portfolio-theme` | Light or dark theme. |
| `portfolio-visitor-name` | Visitor's saved name. |
| `portfolio-project-preferences` | Selected category filter and sort order. |
| `portfolio-github-cache-v1-s202340310` | Cached repository fields and the time they were saved. |

All local-storage reads and writes use `try/catch`.

When storage is unavailable, the controls still work during the current page view, but persistence and caching may not work.

### 7.2 Visitor Name

On the first visit, a form asks for a name.

After saving, the form is hidden and a welcome message appears with a Change name button. Returning visitors see their saved name.

Change name reopens the form with the current name selected for editing.

The visitor-name feature is separate from contact-form validation. It requires a non-empty name and does not apply the contact form's two-letter rule.

The name is displayed using `textContent`.

### 7.3 Project Preferences

The category filter and sort order are restored before the first project update.

Saved values are accepted only when they match controls currently present in the HTML. Invalid saved JSON or unsupported values fall back to defaults.

Preferences are saved only when the category or sort changes. Searching and changing the level do not cause storage writes.

Search text and level selection are not persisted.

## 8. Visible-Tab Timer

The header timer displays elapsed visible time in minutes and seconds.

`performance.now()` measures elapsed time. A one-second interval updates the display, but the elapsed time is not calculated by counting interval callbacks.

When the document becomes hidden:

1. The current visible period is added to the accumulated time.
2. The interval is cleared.
3. The timer pauses.

When the document becomes visible, timing resumes.

The implementation also handles `pagehide` and `pageshow` for navigation and browser-history restoration.

Refreshing starts a new timer. The timer measures tab visibility, not active typing, clicking, or attention.

## 9. Performance Improvements

### 9.1 GitHub Result Cache

Successful repository results are cached for 15 minutes.

Only fields used by the cards and sorting are stored. Cached data is checked for the expected structure before use.

A valid cache avoids a new API request after refresh. An expired or invalid cache causes a normal fetch. Successful empty results are also cached; failed requests are not.

Cache expiry does not trigger a background refresh. Fresh data is requested on the next loading attempt after expiry.

### 9.2 Script Loading

The script is loaded once with `defer`:

```html
<script src="js/script.js" defer></script>
```

This allows downloading during HTML parsing while delaying execution until the document has been parsed.

### 9.3 Images

The original project images already used lazy loading and a fixed displayed height.

Inspection of the Assignment 2 images found:

| Image | Original dimensions | Original size |
|---|---|---|
| `anpr.png` | 547 × 365 | 12,492 bytes |
| `etl.png` | 597 × 335 | 31,912 bytes |

Both original files contained JPEG image data despite their `.png` extensions.

The ANPR image was converted to WebP, and the ETL image is stored as JPEG with the correct extension. Their final sizes are 7,414 bytes and 25,462 bytes respectively, compared with 12,492 bytes and 31,912 bytes in Assignment 2.

Both image elements include explicit dimensions, lazy loading, and asynchronous decoding.

### 9.4 Other Improvements

- Category and sort preferences are written only when those selections change.
- Existing cards are moved rather than rebuilt during filtering and sorting.
- The visit timer stops its interval while the tab is hidden.
- The reveal observer stops watching elements after they become visible.
- The reveal observer uses a threshold of 0, so an element is revealed as soon as any part of it enters the viewport.

## 10. Testing

### 10.1 Manual Testing

I read each change before using it. I tested every new feature after each change by opening the site in VS Code's integrated browser and using it.

| Feature | What I checked |
|---|---|
| GitHub API | Repository cards load and match the portfolio design. The loading message appears first. |
| Category filter | Each category button shows only matching projects. |
| Search | Typing updates the visible projects and works together with the filter. |
| Sorting | Newest first, Oldest first, and Name A–Z reorder the cards. |
| Level selector | All levels, Beginner, and Advanced change the visible cards and the message. |
| Visitor name | The name is saved, the welcome message appears, Change name works, and the name remains after a refresh. |
| Saved preferences | The selected category and sort order are restored after a refresh. |
| Contact form | Empty, too-short, and invalid input show errors. The submit button stays disabled until all fields are valid. The counter updates. A valid submission shows the confirmation and resets the form. |
| Timer | The timer counts minutes and seconds. |
| Theme | The theme switch works and the choice is remembered. |
| Reveal animation | After I changed the observer threshold from 0.12 to 0, sections and cards appear correctly. |

### 10.2 Bug Found and Fixed

The scroll-reveal animation used an `IntersectionObserver` threshold of 0.12. I found this while testing and changed the threshold to 0. I then tested the animation again.

### 10.3 Lighthouse

I ran Lighthouse in Chrome DevTools in mobile mode.

| Category | Score |
|---|---|
| Performance | 98 |
| Accessibility | 98 |
| Best Practices | 96 |
| SEO | 100 |

These scores come from one run and may vary slightly between runs.

### 10.4 Not Tested

The site was not tested in other browsers or on physical devices.

## 11. Known Limitations

- The contact form has no backend, so it does not send or save messages.
- The email check verifies the format only, not whether the address exists.
- GitHub's unauthenticated API allows a limited number of requests per hour. If the limit is reached, the site shows a message and a cooldown before retrying.
- Repository levels are assigned manually for two repositories. Other repositories appear only under All levels.
- The repository cache lasts 15 minutes and does not refresh in the background.
- Saved data lives in the browser's local storage, so it is not shared between browsers or devices and does not work if storage is blocked.
- Search text and the selected level are not remembered after a refresh.
- The timer measures how long the tab is visible, not how long the visitor is active, and it restarts when the page is refreshed.
- Only public repositories are displayed.