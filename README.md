# Coding Micro Drills

A no-build static practice app for Kotlin interview patterns inspired by Blind 75. It currently focuses on Arrays & Hashing and Two Pointers & Sliding Window.

## Live app

[Open Coding Micro Drills](https://elkayjae.github.io/coding-micro-drills/)

## Run locally

For a quick preview, open `index.html` in a browser. To test install/offline behavior, serve the folder from `localhost` (service workers do not run from `file://`).

Quick sessions link two concepts through Stage 1 selection (single-choice or select-all when appropriate), Stage 2 step ordering, and Stage 3 Kotlin syntax recall. The Kotlin gotcha cards rotate daily and focus on missed questions or due reviews when available. Questions you answer correctly return at increasing intervals; missed questions return the next day and can also be practiced from the Missed / Gotchas queue. Progress is stored in this browser on this device.

Question content is organized by topic in `question-bank/`; `question-bank.js` combines those drills with the lesson metadata used by the app.

## Install on Android

Open the live app in Chrome. Use the **Install App** prompt when it appears, or open Chrome's ⋮ menu and choose **Install app** / **Add to Home screen**. The app shell is cached for offline use after the first successful online load. Practice progress remains local to each device/browser and does not sync.

## Deployment

GitHub Pages deploys the `main` branch from the repository root. The compiled stylesheet is committed, so deploying and using the app requires no build step.

When changing Tailwind classes, run `npm install` once and `npm run build:css`, then commit the updated `styles.css`.
