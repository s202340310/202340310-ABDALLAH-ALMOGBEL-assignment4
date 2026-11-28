// Internal navigation: respect the visitor's reduced-motion preference.
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener('click', (event) => {
    const targetId = link.getAttribute('href').slice(1);
    const target = document.getElementById(targetId);

    if (!target) {
      return;
    }

    event.preventDefault();

    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    target.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth'
    });
  });
});

// Theme: restore and save the preference without requiring storage access.
const THEME_STORAGE_KEY = 'portfolio-theme';

const themeToggle = document.getElementById('theme-toggle');
const body = document.body;

function applyTheme(theme, savePreference = false) {
  const useLightTheme = theme === 'light';

  if (useLightTheme) {
    body.setAttribute('data-theme', 'light');
  } else {
    body.removeAttribute('data-theme');
  }

  themeToggle.textContent = useLightTheme ? '☀️' : '🌙';
  themeToggle.setAttribute(
    'aria-label',
    useLightTheme ? 'Switch to dark theme' : 'Switch to light theme'
  );
  themeToggle.setAttribute('aria-pressed', String(useLightTheme));

  if (savePreference) {
    try {
      localStorage.setItem(
        THEME_STORAGE_KEY,
        useLightTheme ? 'light' : 'dark'
      );
    } catch {
      // Theme switching still works when storage is unavailable.
    }
  }
}

try {
  const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
  applyTheme(savedTheme === 'light' ? 'light' : 'dark');
} catch {
  applyTheme('dark');
}

themeToggle.addEventListener('click', () => {
  const currentTheme = body.getAttribute('data-theme');

  applyTheme(currentTheme === 'light' ? 'dark' : 'light', true);
});

// Projects: category, search, level, and sorting work together.
const PROJECT_PREFERENCES_KEY = 'portfolio-project-preferences';

const projectsGrid = document.getElementById('projects-grid');

// Only category buttons belong here. Other buttons reuse the styling class.
const filterButtons = Array.from(
  document.querySelectorAll('.filter-group [data-filter]')
);

const projectSearch = document.getElementById('project-search');
const projectSort = document.getElementById('project-sort');
const projectLevel = document.getElementById('project-level');
const levelMessage = document.getElementById('level-message');
const noProjectsMessage = document.getElementById('no-projects');

let activeProjectFilter = 'all';

function saveProjectPreferences() {
  const preferences = {
    filter: activeProjectFilter,
    sort: projectSort.value
  };

  try {
    localStorage.setItem(
      PROJECT_PREFERENCES_KEY,
      JSON.stringify(preferences)
    );
  } catch {
    // Filtering and sorting still work during this page view.
  }
}

function restoreProjectPreferences() {
  try {
    const savedPreferences = localStorage.getItem(
      PROJECT_PREFERENCES_KEY
    );

    if (!savedPreferences) {
      return;
    }

    const preferences = JSON.parse(savedPreferences);

    if (
      !preferences ||
      typeof preferences !== 'object' ||
      Array.isArray(preferences)
    ) {
      return;
    }

    // Restore only values supported by the current HTML controls.
    const validFilter = filterButtons.some((button) => {
      return button.dataset.filter === preferences.filter;
    });

    if (validFilter) {
      activeProjectFilter = preferences.filter;
    }

    const validSort = Array.from(projectSort.options).some((option) => {
      return option.value === preferences.sort;
    });

    if (validSort) {
      projectSort.value = preferences.sort;
    }
  } catch {
    // Keep defaults if storage is blocked or saved JSON is invalid.
  }
}

function compareProjectNames(cardA, cardB) {
  const nameA = cardA.dataset.name || cardA.querySelector('h3').textContent;
  const nameB = cardB.dataset.name || cardB.querySelector('h3').textContent;

  return nameA.localeCompare(nameB, 'en', {
    sensitivity: 'base',
    numeric: true
  });
}

function updateProjects() {
  const searchTerm = projectSearch.value.trim().toLowerCase();
  const sortOrder = projectSort.value;
  const selectedLevel = projectLevel.value;

  filterButtons.forEach((button) => {
    button.setAttribute(
      'aria-pressed',
      String(button.dataset.filter === activeProjectFilter)
    );
  });

  // Query again so cards loaded from GitHub are included.
  const cards = Array.from(projectsGrid.querySelectorAll('.project'));

  cards.sort((cardA, cardB) => {
    if (sortOrder === 'name') {
      return compareProjectNames(cardA, cardB);
    }

    const dateA = Date.parse(cardA.dataset.date || '');
    const dateB = Date.parse(cardB.dataset.date || '');

    const validDateA = Number.isFinite(dateA);
    const validDateB = Number.isFinite(dateB);

    // Missing dates go last in both date orders.
    if (!validDateA && !validDateB) {
      return compareProjectNames(cardA, cardB);
    }

    if (!validDateA) {
      return 1;
    }

    if (!validDateB) {
      return -1;
    }

    const difference = sortOrder === 'oldest'
      ? dateA - dateB
      : dateB - dateA;

    // Use alphabetical order when dates are equal.
    return difference || compareProjectNames(cardA, cardB);
  });

  let visibleCount = 0;
  const sortedCards = document.createDocumentFragment();

  cards.forEach((card) => {
    const categoryMatches =
      activeProjectFilter === 'all' ||
      card.dataset.category === activeProjectFilter;

    const searchMatches = card.textContent
      .toLowerCase()
      .includes(searchTerm);

    const levelMatches =
      selectedLevel === 'all' ||
      card.dataset.level === selectedLevel;

    const shouldShow = categoryMatches && searchMatches && levelMatches;

    card.hidden = !shouldShow;

    if (shouldShow) {
      visibleCount += 1;
    }

    // Move existing cards rather than rebuilding their contents.
    sortedCards.append(card);
  });

  projectsGrid.append(sortedCards);
  noProjectsMessage.hidden = visibleCount > 0;

  const levelText = selectedLevel === 'all'
    ? 'Showing projects of all levels.'
    : `Showing ${selectedLevel} projects.`;

  levelMessage.textContent =
    `${levelText} ${visibleCount} ` +
    `${visibleCount === 1 ? 'match' : 'matches'}.`;
}

filterButtons.forEach((button) => {
  button.addEventListener('click', () => {
    activeProjectFilter = button.dataset.filter;
    updateProjects();
    saveProjectPreferences();
  });
});

projectSearch.addEventListener('input', updateProjects);
projectLevel.addEventListener('change', updateProjects);

projectSort.addEventListener('change', () => {
  updateProjects();
  saveProjectPreferences();
});

// Restore before the first render so saved selections are applied immediately.
restoreProjectPreferences();
updateProjects();

// Contact form: front-end validation only; no email is sent.
const contactForm = document.getElementById('contact-form');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const messageInput = document.getElementById('message');
const formFeedback = document.getElementById('form-feedback');
const messageCounter = document.getElementById('message-counter');
const contactSubmit = contactForm.querySelector('button[type="submit"]');

const formFields = [
  { input: nameInput, error: document.getElementById('name-error') },
  { input: emailInput, error: document.getElementById('email-error') },
  { input: messageInput, error: document.getElementById('message-error') }
];

function clearFieldError(field) {
  field.error.textContent = '';
  field.error.hidden = true;
  field.input.removeAttribute('aria-invalid');
}

function showFieldError(field, message) {
  field.error.textContent = message;
  field.error.hidden = false;
  field.input.setAttribute('aria-invalid', 'true');
}

function showFormFeedback(message, type) {
  formFeedback.textContent = message;
  formFeedback.className = `form-feedback is-${type}`;
  formFeedback.hidden = false;
}

function clearFormFeedback() {
  formFeedback.textContent = '';
  formFeedback.className = 'form-feedback';
  formFeedback.hidden = true;
}

function getMessageLength() {
  // Count Unicode code points, excluding leading and trailing whitespace.
  return Array.from(messageInput.value.trim()).length;
}

function getFieldError(input) {
  const value = input.value.trim();

  if (input === nameInput) {
    if (!value) {
      return 'Please enter your name.';
    }

    // Count letters across languages, including Arabic.
    const letters = value.match(/\p{L}/gu) || [];

    if (letters.length < 2) {
      return 'Your name must contain at least 2 letters.';
    }
  }

  if (input === emailInput) {
    if (!value) {
      return 'Please enter your email address.';
    }

    // Require at least one dot separating non-empty domain parts.
    const emailPattern = /^[^\s@]+@[^\s@.]+(?:\.[^\s@.]+)+$/;

    if (!emailInput.validity.valid || !emailPattern.test(value)) {
      return 'Please enter a valid email, such as name@example.com.';
    }
  }

  if (input === messageInput) {
    if (!value) {
      return 'Please enter a message.';
    }

    if (getMessageLength() < 10) {
      return 'Your message must contain at least 10 characters.';
    }
  }

  return '';
}

function validateField(field) {
  const errorMessage = getFieldError(field.input);

  if (errorMessage) {
    showFieldError(field, errorMessage);
  } else {
    clearFieldError(field);
  }

  return errorMessage === '';
}

function updateContactState() {
  const count = getMessageLength();

  messageCounter.textContent =
    `${count} ${count === 1 ? 'character' : 'characters'} — minimum 10. ` +
    'Leading and trailing spaces are not counted.';

  // Checking validity here does not show errors on untouched fields.
  contactSubmit.disabled = !formFields.every((field) => {
    return getFieldError(field.input) === '';
  });
}

formFields.forEach((field) => {
  const handleFieldChange = () => {
    clearFormFeedback();
    validateField(field);
    updateContactState();
  };

  field.input.addEventListener('input', handleFieldChange);
  field.input.addEventListener('change', handleFieldChange);

  field.input.addEventListener('blur', () => {
    validateField(field);
    updateContactState();
  });
});

contactForm.addEventListener('submit', (event) => {
  event.preventDefault();
  clearFormFeedback();

  // Recheck every field even though invalid input disables the button.
  const invalidFields = [];

  formFields.forEach((field) => {
    if (!validateField(field)) {
      invalidFields.push(field.input);
    }
  });

  updateContactState();

  if (invalidFields.length > 0) {
    showFormFeedback(
      'Please correct the highlighted fields and try again.',
      'error'
    );

    invalidFields[0].focus();
    return;
  }

  const name = nameInput.value.trim();

  contactForm.reset();
  formFields.forEach(clearFieldError);
  updateContactState();

  showFormFeedback(
    `Thanks, ${name}! The form passed validation. This demo does not send email.`,
    'success'
  );
});

updateContactState();
window.addEventListener('pageshow', updateContactState);

// Reveal animation: keep content visible when animation is unavailable or unwanted.
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;

const revealElements = document.querySelectorAll(
  '.reveal-section, .reveal-card'
);

if (!prefersReducedMotion && 'IntersectionObserver' in window) {
  body.classList.add('js-reveal-enabled');

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0 });

  revealElements.forEach((element) => {
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add('is-visible');
  });
}

// GitHub repositories: API loading, caching, and retry handling.
const GITHUB_USERNAME = 's202340310';
const GITHUB_CACHE_KEY = `portfolio-github-cache-v1-${GITHUB_USERNAME}`;
const GITHUB_CACHE_DURATION = 15 * 60 * 1000;

// Repositories not listed here appear under "All levels" only.
const repositoryLevels = new Map([
  ['202340310-ABDALLAH_ALMOGBEL-assignment1', 'beginner'],
  ['202340310-ABDALLAH-ALMOGBEL-assignment2', 'advanced']
]);

const githubStatus = document.getElementById('github-status');
const githubRetry = document.getElementById('github-retry');

let githubLoading = false;
let githubRetryAfter = 0;
let githubRetryTimer = null;

function createRepositoryCard(repo) {
  const card = document.createElement('article');
  card.className = 'project github-project';
  card.dataset.category = 'github';
  card.dataset.name = repo.name;
  card.dataset.date = repo.created_at || '';
  card.dataset.level = repositoryLevels.get(repo.name) || 'unclassified';

  const banner = document.createElement('div');
  banner.className = 'repository-banner';
  banner.textContent = '</>';
  banner.setAttribute('aria-hidden', 'true');

  const content = document.createElement('div');
  content.className = 'project-content';

  const category = document.createElement('p');
  category.className = 'project-category';
  category.textContent = 'GitHub Repository';

  const heading = document.createElement('h3');
  const link = document.createElement('a');

  link.href =
    `https://github.com/${encodeURIComponent(GITHUB_USERNAME)}/` +
    encodeURIComponent(repo.name);

  // API content is displayed as text, never interpreted as HTML.
  link.textContent = repo.name;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  heading.append(link);

  const description = document.createElement('p');
  description.textContent =
    repo.description || 'No description provided yet.';

  const metadata = document.createElement('p');
  metadata.className = 'repository-meta';
  metadata.textContent =
    `${repo.language || 'Language not specified'} · ` +
    `${repo.stargazers_count || 0} stars`;

  content.append(category, heading, description, metadata);
  card.append(banner, content);

  return card;
}

function updateRetryButton() {
  const seconds = Math.ceil((githubRetryAfter - Date.now()) / 1000);

  githubRetry.disabled = seconds > 0;
  githubRetry.textContent = seconds > 0
    ? `Retry in ${seconds}s`
    : 'Retry';

  if (seconds <= 0) {
    clearInterval(githubRetryTimer);
    githubRetryTimer = null;
  }
}

function readGitHubCache() {
  try {
    const saved = localStorage.getItem(GITHUB_CACHE_KEY);

    if (!saved) {
      return null;
    }

    const cache = JSON.parse(saved);

    if (
      !cache ||
      !Number.isFinite(cache.savedAt) ||
      !Array.isArray(cache.repositories)
    ) {
      return null;
    }

    const age = Date.now() - cache.savedAt;

    if (age < 0 || age >= GITHUB_CACHE_DURATION) {
      return null;
    }

    // Ignore malformed cached data instead of breaking card rendering.
    const valid = cache.repositories.every((repo) => {
      return (
        repo &&
        typeof repo.name === 'string' &&
        typeof repo.description === 'string' &&
        typeof repo.language === 'string' &&
        typeof repo.created_at === 'string' &&
        Number.isFinite(repo.stargazers_count)
      );
    });

    return valid ? cache.repositories : null;
  } catch {
    // Fetch normally if storage is blocked or JSON is invalid.
    return null;
  }
}

function saveGitHubCache(repositories) {
  try {
    // Save only the fields used by the cards and sorting.
    const compactRepositories = repositories.map((repo) => ({
      name: repo.name,
      description: repo.description || '',
      language: repo.language || '',
      created_at: repo.created_at || '',
      stargazers_count: repo.stargazers_count || 0
    }));

    localStorage.setItem(
      GITHUB_CACHE_KEY,
      JSON.stringify({
        savedAt: Date.now(),
        repositories: compactRepositories
      })
    );
  } catch {
    // Repository rendering still works if the cache cannot be saved.
  }
}

function displayGitHubRepositories(repositories) {
  const cards = document.createDocumentFragment();

  repositories.forEach((repo) => {
    cards.append(createRepositoryCard(repo));
  });

  // Replace API cards while preserving the manual project cards.
  projectsGrid.querySelectorAll('.github-project').forEach((card) => {
    card.remove();
  });

  projectsGrid.append(cards);
  updateProjects();

  githubStatus.textContent = repositories.length
    ? `${repositories.length} public GitHub repositories loaded.`
    : 'No public GitHub repositories to show yet.';
}

async function loadGitHubRepositories() {
  // Prevent overlapping requests and retries during a rate-limit cooldown.
  if (githubLoading || Date.now() < githubRetryAfter) {
    return;
  }

  githubLoading = true;
  githubRetry.hidden = true;
  githubStatus.textContent = 'Loading GitHub repositories…';
  projectsGrid.setAttribute('aria-busy', 'true');

  // Limit the entire fetch operation, including pagination, to 15 seconds.
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);

  try {
    const cachedRepositories = readGitHubCache();

    if (cachedRepositories !== null) {
      displayGitHubRepositories(cachedRepositories);
      return;
    }

    const repositories = [];
    let page = 1;
    let hasNextPage = true;

    while (hasNextPage) {
      const url =
        `https://api.github.com/users/${encodeURIComponent(GITHUB_USERNAME)}` +
        `/repos?sort=updated&direction=desc&per_page=100&page=${page}`;

      const response = await fetch(url, {
        headers: {
          Accept: 'application/vnd.github+json'
        },
        signal: controller.signal
      });

      if (!response.ok) {
        const details = await response.json().catch(() => ({}));

        const rateLimited =
          response.status === 429 ||
          (
            response.status === 403 &&
            (
              response.headers.get('x-ratelimit-remaining') === '0' ||
              response.headers.has('retry-after') ||
              /rate limit|secondary limit/i.test(details?.message || '')
            )
          );

        if (rateLimited) {
          const retryAfter = Number(response.headers.get('retry-after'));
          const resetTime =
            Number(response.headers.get('x-ratelimit-reset')) * 1000;

          if (retryAfter > 0) {
            githubRetryAfter = Date.now() + retryAfter * 1000;
          } else if (resetTime > Date.now()) {
            githubRetryAfter = resetTime;
          } else {
            githubRetryAfter = Date.now() + 60000;
          }

          throw new Error(
            'GitHub is receiving too many requests right now. ' +
            'Please wait for the retry button, then try again.'
          );
        }

        throw new Error(
          'We couldn’t load the GitHub repositories right now. ' +
          'Please try again in a moment.'
        );
      }

      const data = await response.json();

      if (
        !Array.isArray(data) ||
        data.some((repo) => !repo || typeof repo.name !== 'string')
      ) {
        throw new Error(
          'GitHub returned an unexpected response. Please try again.'
        );
      }

      repositories.push(...data);

      // GitHub's Link header indicates whether another result page exists.
      hasNextPage = /rel="next"/.test(
        response.headers.get('link') || ''
      );

      page += 1;
    }

    displayGitHubRepositories(repositories);
    saveGitHubCache(repositories);
  } catch (error) {
    if (error.name === 'AbortError') {
      githubStatus.textContent =
        'GitHub is taking too long to respond. Please try again.';
    } else if (error instanceof TypeError) {
      githubStatus.textContent =
        'We couldn’t reach GitHub. ' +
        'Check your internet connection and try again.';
    } else {
      githubStatus.textContent = error.message;
    }

    githubRetry.hidden = false;
    updateRetryButton();

    if (githubRetryAfter > Date.now()) {
      clearInterval(githubRetryTimer);
      githubRetryTimer = setInterval(updateRetryButton, 1000);
    }
  } finally {
    // This also runs when cached data causes an early return.
    clearTimeout(timeout);
    githubLoading = false;
    projectsGrid.setAttribute('aria-busy', 'false');
  }
}

githubRetry.addEventListener('click', loadGitHubRepositories);
loadGitHubRepositories();

// Visitor name: remember it without mixing it with the contact form.
const VISITOR_NAME_KEY = 'portfolio-visitor-name';

const visitorForm = document.getElementById('visitor-form');
const visitorNameInput = document.getElementById('visitor-name');
const visitorGreeting = document.getElementById('visitor-greeting');
const changeVisitorName = document.getElementById('change-visitor-name');

let visitorName = '';

function showVisitorGreeting() {
  visitorGreeting.textContent = `Welcome back, ${visitorName}!`;
  visitorForm.hidden = true;
  changeVisitorName.hidden = false;
}

try {
  const savedName = localStorage.getItem(VISITOR_NAME_KEY);

  if (savedName && savedName.trim()) {
    visitorName = savedName.trim().slice(0, 50);
  }
} catch {
  // The name form still works when storage is unavailable.
}

if (visitorName) {
  showVisitorGreeting();
}

visitorForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const enteredName = visitorNameInput.value.trim();

  if (!enteredName) {
    visitorNameInput.setCustomValidity('Please enter your name.');
    visitorNameInput.reportValidity();
    return;
  }

  visitorName = enteredName;

  try {
    localStorage.setItem(VISITOR_NAME_KEY, visitorName);
  } catch {
    // Keep the name for this page view even if saving fails.
  }

  showVisitorGreeting();
  changeVisitorName.focus();
});

visitorNameInput.addEventListener('input', () => {
  visitorNameInput.setCustomValidity('');
});

changeVisitorName.addEventListener('click', () => {
  visitorForm.hidden = false;
  changeVisitorName.hidden = true;

  visitorNameInput.value = visitorName;
  visitorNameInput.setCustomValidity('');
  visitorNameInput.focus();
  visitorNameInput.select();
});

// Visit timer: count visible-tab time rather than interval callbacks.
const visitTime = document.getElementById('visit-time');

let elapsedVisibleTime = 0;
let visibleSince = null;
let visitTimerId = null;

function updateVisitTimer() {
  const currentSessionTime = visibleSince === null
    ? 0
    : performance.now() - visibleSince;

  const totalSeconds = Math.floor(
    (elapsedVisibleTime + currentSessionTime) / 1000
  );

  const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');

  visitTime.textContent = `${minutes}:${seconds}`;
}

function startVisitTimer() {
  if (visitTimerId !== null || document.hidden) {
    return;
  }

  visibleSince = performance.now();
  updateVisitTimer();
  visitTimerId = setInterval(updateVisitTimer, 1000);
}

function pauseVisitTimer() {
  if (visibleSince !== null) {
    elapsedVisibleTime += performance.now() - visibleSince;
    visibleSince = null;
  }

  clearInterval(visitTimerId);
  visitTimerId = null;
  updateVisitTimer();
}

document.addEventListener('visibilitychange', () => {
  if (document.hidden) {
    pauseVisitTimer();
  } else {
    startVisitTimer();
  }
});

// Pause when navigating away; resume if browser history restores the page.
window.addEventListener('pagehide', pauseVisitTimer);
window.addEventListener('pageshow', startVisitTimer);

startVisitTimer();