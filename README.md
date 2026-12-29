# Shalin Bhavsar: portfolio

An interactive portfolio where the main projects are small working demos, built with Astro, React and TypeScript.

| Demo | What it does | Based on |
|---|---|---|
| Opening quiz | Estimates the visitor's data knowledge with item response theory | [Autoirt](https://github.com/Shalin056/Autoirt) |
| Ship's bill | Works out demurrage and despatch live | [Industrial-Training](https://github.com/Shalin056/Industrial-Training) |
| Stock model | Visitor against the model on seven real earnings calls | [Earning-Intelligence](https://github.com/Shalin056/Earning-Intelligence) |
| Film picker | Recommendations three ways, for 400 films | [MRS](https://github.com/Shalin056/MRS) |
| Dataset check | Filters 5,000 Hugging Face datasets by five trust rules | [Datatrust](https://github.com/Shalin056/Datatrust) |

## Run it

Needs Node.js 22.18 or newer.

```bash
npm install
npm run dev      # http://localhost:4321
npm test         # logic and data checks
npm run build    # static site in dist/
```

## Where things are

- `src/pages/index.astro`: the page
- `src/components/`: one React component per demo
- `src/lib/`: the maths, with tests
- `src/data/projects.ts`: the project list; add an entry to add a project
- `src/styles/site.css`: the theme colours are on the first line
- `scripts/layout-audit.js`: checks many screen sizes for overflow, overlap and tiny text
- `scripts/export_data.py`: rebuilds the demo data from local copies of the project repos

## What is real and what is illustrative

- The stock, film and dataset demos use exported results. Stock predictions are out of sample: the model had not seen those calls.
- Earnings-call summaries are written in my own words from the transcripts.
- Quiz difficulties are set by hand, and the ships and rates are made up. The laytime formula is the real app's.

## Credits

Film details and posters: [TMDB](https://www.themoviedb.org/). This product uses the TMDB API but is not endorsed or certified by TMDB. Ratings: [MovieLens](https://grouplens.org/datasets/movielens/32m/).
