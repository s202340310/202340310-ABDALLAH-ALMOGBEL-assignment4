# Portfolio Website — Assignment 4

## Project Description

This is my personal portfolio website, built with HTML, CSS, and JavaScript. It builds on Assignment 3 by adding an interactive data-processing demonstration, improving the responsive design and error handling, and publishing the website through GitHub Pages.

The portfolio introduces my interests in data science and machine learning, presents my projects, and displays public repositories from my GitHub account.

Its main sections are **About**, **Projects**, **Data Pipeline**, and **Contact**.

## Live Website

[Visit my portfolio](https://s202340310.github.io/202340310-ABDALLAH-ALMOGBEL-assignment4/)

## Features

| Area | Feature |
|---|---|
| Project showcase | Manual cards for my ANPR and X.com ETL Pipeline projects |
| GitHub integration | Public repositories loaded through the GitHub API |
| Project controls | Combined category filtering, search, level selection, and sorting |
| Innovation | Interactive demonstration of cleaning text, creating structured records, and generating insights |
| Themes | Dark and light themes with a saved preference |
| Visitor greeting | Saves a visitor's name and restores it after refreshing, with Change name and Cancel buttons to edit the name without losing the saved one |
| Contact form | Client-side validation, field errors, and a character counter |
| Error handling | API loading messages, timeout handling, retry behavior, and storage-failure feedback |
| Visit timer | Tracks time while the browser tab is visible |
| Responsive design | Layout adjustments for phones, tablets, and desktop screens |
| Accessibility | Labeled controls, visible keyboard focus, status messages, and reduced-motion support |

## Interactive Data Pipeline

The **From Text to Insights** section reflects my interest in data engineering.

Visitors process six fictional student posts through four stages:

1. **Raw text:** view the original posts.
2. **Cleaned text:** remove links and hashtag symbols, normalize case and whitespace, and remove duplicate posts.
3. **Structured records:** organize the cleaned text into records containing an ID, topics, and a rule-based sentiment label.
4. **Insights:** display summary metrics and charts calculated from the records.

The demonstration runs entirely in the browser. It uses predefined keyword rules, not an AI model, and does not collect real student feedback or fetch posts from X.com.

## Run Locally

No package installation, framework, or build process is required.

### Option 1: VS Code Live Server

1. Download the repository as a ZIP and extract it, or clone the repository.
2. Open the project folder in VS Code.
3. Install the **Live Server** extension if needed.
4. Right-click `index.html` and choose **Open with Live Server**.
5. Open the local address provided by the extension.

### Option 2: Python

If Python is installed, open a terminal in the project folder and run:

```bash
python -m http.server 8000
```

Open:

```text
http://localhost:8000
```

An internet connection is needed to load GitHub repositories when no valid cached results are available.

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
│       ├── anpr.webp
│       └── etl.jpg
├── docs/
│   ├── ai-usage-report.md
│   └── technical-documentation.md
├── presentation/
│   ├── slides.pdf
│   └── demo-video.mp4
└── .gitignore
```

## Performance Results

A Lighthouse run recorded:

| Category | Score |
|---|---:|
| Performance | 99 |
| Accessibility | 100 |
| Best Practices | 96 |
| SEO | 100 |

These are results from one run, not guaranteed scores for every device or browser.

## Known Limitations

- The contact form validates input but does not send or save messages.
- The pipeline uses fixed fictional samples and simple keyword rules.
- Sentiment rules do not understand context, sarcasm, or negation.
- GitHub repository loading depends on network access and API availability.
- Repository levels are assigned manually.
- Saved preferences are specific to the browser and site origin.
- Search text, project level, and pipeline progress are not saved after refreshing.
- The website does not provide an offline installation or service worker.
- Compatibility with older browsers is not guaranteed.

See [Technical Documentation](docs/technical-documentation.md) for implementation details, testing notes, and a short user guide.

## AI Use Summary

I used ChatGPT (GPT 6 Astra) to help plan Assignment 4, develop and explain the interactive pipeline, review responsive styles and error handling, interpret Lighthouse results, review code, and draft documentation. I read and tested the generated code, and I made my own changes afterward, including a Cancel button for the visitor-name feature.

AI assistance supported development; the website itself does not contain an AI model or call an AI service.

The detailed usage log and declaration are in the [AI Usage Report](docs/ai-usage-report.md). Full conversations and original AI-generated artifacts are submitted separately as AI evidence.