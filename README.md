# Strait of Hormuz and Malaysian Industries Dashboard

Intern Data Analytics Assignment
Author: Alif Farhan Bin Mohd Faizrul Hisham

A React web app presenting the geopolitical impact of the Strait of Hormuz
crisis on Malaysian industries, built alongside a Python data pipeline
(scraper, market data fetcher, cleaner, and analyzer).

## Requirements

- Node.js 18 or newer (check with `node --version`, download from nodejs.org if missing)
- npm (comes with Node.js)

## Running it locally

1. Open a terminal in this folder (`hormuz-dashboard-app`).
2. Install dependencies:
   ```
   npm install
   ```
3. Start the development server:
   ```
   npm run dev
   ```
4. Open the URL it prints (usually `http://localhost:5173`) in your browser.
5. To stop the server, press `Ctrl + C` in the terminal.

The page auto-reloads whenever you edit a file in `src/`.

## Project structure

```
hormuz-dashboard-app/
  src/
    components/     React components, one per dashboard page
    data/           JSON data files (currently seed data)
    App.jsx         Main app, handles page switching
    App.css         All styling
    main.jsx        React entry point
  index.html
  package.json
  vite.config.js
```

## Connecting real data

The Python scripts in the parent project (`hormuz_news_scraper.py`,
`fetch_market_data.py`, `clean_data.py`, `analyze_data.py`) produce CSV
files. To feed real data into this app instead of the seed data:

1. Run the Python pipeline to produce `cleaned_data.csv` and `analysis_summary.csv`.
2. Convert the relevant figures into the same JSON shape used in
   `src/data/marketData.json` and `src/data/timelineData.json`.
3. Replace those two files. The React components will pick up the new data
   automatically since they import directly from the JSON files.

## Publishing to GitHub

1. Create a new empty repository on GitHub (do not initialize it with a README).
2. In this folder, run:
   ```
   git init
   git add .
   git commit -m "Initial commit: Hormuz Malaysia industries dashboard"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```
3. Replace `YOUR_USERNAME` and `YOUR_REPO_NAME` with your actual GitHub
   username and the repository name you created.
4. If prompted for credentials, GitHub now requires a personal access token
   instead of your password. Generate one under GitHub Settings, Developer
   Settings, Personal Access Tokens, and use it in place of your password.

## Building for deployment (optional)

```
npm run build
```

This produces a `dist/` folder with a static, production-ready build that
can be hosted on GitHub Pages, Vercel, Netlify, or any static host.
