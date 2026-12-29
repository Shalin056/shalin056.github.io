# Shalin Bhavsar: portfolio

**Live site: [shalin056.github.io](https://shalin056.github.io)**

An interactive portfolio shaped like a bookshelf. Pick a project and its book opens to a small working demo. Built with Astro, React and TypeScript.

| Book | Demo | Based on |
|---|---|---|
| Exam Questions (AutoIRT) | Estimates the visitor's data knowledge with item response theory | [Autoirt](https://github.com/Shalin056/Autoirt) |
| YouTube Hits | Shows how often the model picks the hit, in six countries | [youtube-engagement-optimizer](https://github.com/Shalin056/youtube-engagement-optimizer) |
| Stock Moves | Visitor against the model on seven real earnings calls | [Earning-Intelligence](https://github.com/Shalin056/Earning-Intelligence) |
| Movie Picks (Memoirly) | Film recommendations three ways, for 400 films | [MRS](https://github.com/Shalin056/MRS) |
| DataTrust | Filters 5,000 Hugging Face datasets by five trust rules | [Datatrust](https://github.com/Shalin056/Datatrust) |
| Swarm Search | A particle swarm against grid search on a map | [HybridSwarm_TextClassification](https://github.com/Shalin056/HybridSwarm_TextClassification) |
| Late Ships (Laytime) | Works out demurrage and despatch live | [Industrial-Training](https://github.com/Shalin056/Industrial-Training) |

## Run it

Needs Node.js 22.23.4 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm test         # logic and data checks
npm run build    # static site in dist/
```

Every change to `main` is tested, built and published by GitHub (`.github/workflows/site.yml`).

## Where things are

- `src/pages/index.astro`: the page
- `src/pages/summary.astro`: the 60-second page for recruiters.
- `src/pages/resume.astro`: the résumé viewer. To update the résumé, run `python scripts/build_resume.py path/to/resume.pdf`
- `src/data/about.ts`: contact links and tools, shared by both pages
- `src/components/`: `Library.tsx` is the shelf and the open book; the rest are one component per demo
- `src/lib/`: the maths, with tests
- `src/data/projects.ts`: the books; a new entry also needs its demo listed in `Library.tsx`
- `src/data/certificates.ts`: certificates, with links to verify them
- `src/data/stories.ts`: the problem, the work and the lesson for each project
- `src/data/drawings.ts`: the drawings strip; images are in `public/art/`
- `src/styles/site.css`: the theme colours are at the top
- `scripts/layout-audit.js`: checks many screen sizes for overflow, overlap and tiny text
- `scripts/export_data.py`: rebuilds the demo data from local copies of the project repos

## What is real and what is illustrative

- The stock, film and dataset demos use exported results. Stock predictions are out of sample: the model had not seen those calls.
- Earnings-call summaries are written in my own words from the transcripts.
- YouTube scores are the published test results for each country. The swarm map is a simplified example, not the real tuning run.
- Quiz difficulties are set by hand, and the ships and rates are made up. The laytime formula is the real app's.

## Credits

Film details and posters: [TMDB](https://www.themoviedb.org/). This product uses the TMDB API but is not endorsed or certified by TMDB. Ratings: [MovieLens](https://grouplens.org/datasets/movielens/32m/).
