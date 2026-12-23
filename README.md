# Jai Chakkarwar • Portfolio

<!-- Replace the next line with [Live portfolio](https://YOUR-PRODUCTION-DOMAIN) after deploying. -->
**Live portfolio** — Vercel deployment pending.

My personal site showcases backend engineering and generative AI projects, competitive programming, and short notes on engineering decisions.

[Deploy this repository on Vercel](https://vercel.com/new)

## Selected work

| Project | What it explores |
| --- | --- |
| [Dispatch](https://github.com/jayc525/Dispatch) | Real-time driver matching and concurrent ride requests |
| [FinTrack](https://github.com/jayc525/AI-finance-tracker) | Natural-language expense tracking and anomaly detection |
| [Weather Safety Advisor](https://github.com/jayc525/WeatherSafety-Advisor) | Weather forecasts and rule-based recommendations |
| [AI Study Buddy](https://github.com/jayc525/AI_Study_Buddy) | Local document retrieval and question answering |

## Run locally

The site uses React, Tailwind CSS and Vite. Use Node.js 22.12 or newer in the Node 22 series.

```sh
npm install
npm run dev
```

Open the URL printed by Vite. Run `npm run build` to create the production site in `dist/` and a standalone `Portfolio.html`. Run `npm run preview` to check the production build.

## Deploy on Vercel

Import [jayc525/Portfolio](https://github.com/jayc525/Portfolio) at [Vercel New Project](https://vercel.com/new). Select Vite, leave the root at the repository root, build with `npm run build` and serve `dist`. No environment variables are needed. If the build reports missing Linux native bindings, override the install command with `npm install --no-package-lock --include=optional`.

After deployment, copy the production domain into the live portfolio link at the top of this file.

