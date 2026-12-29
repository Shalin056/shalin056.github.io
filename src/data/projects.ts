export type Hue = 'red' | 'orange' | 'yellow';
export type Project = {
  id: string; spine: string; name: string; kind: string; status?: string;
  /** cover: colour of the book. hue: accent used inside it. tall: height on the shelf, in %. */
  cover: string; hue: Hue; tall: number;
  figure: string; means: string; text: string; tech: string[];
  compare?: { label: string; show: string; value: number; mine?: boolean }[]; compareNote?: string;
  demo: { title: string; intro: string; note: string };
  links: { label: string; href: string }[];
};
const gh = (r: string) => ({ label: 'Code on GitHub', href: `https://github.com/Shalin056/${r}` });

// Figures come from each repo's README or results files, except AutoIRT's, which come from the GitHub profile.
export const projects: Project[] = [
  { id: 'autoirt', spine: 'AutoIRT', name: 'AutoIRT research', kind: 'Research', status: 'Paper in preparation', cover: 'yellow', hue: 'yellow', tall: 92,
    figure: '35–40%', means: 'less error after tracing the bias to one step',
    text: 'A stress test of a method that estimates how hard a test question is from its content. It works with answers. On brand-new questions it does no better than logistic regression.',
    tech: ['Python', 'NumPy', 'SciPy', 'AutoGluon'],
    compare: [{ label: 'This work', show: '0.4746', value: 0.4746, mine: true }, { label: 'AutoGluon', show: '0.4942', value: 0.4942 }], compareNote: 'Log-loss on held-out answers. Lower is better.',
    demo: { title: 'Let this page estimate you', intro: 'Answer five questions. After each one, the curve narrows around how well you know data.', note: 'This runs a real item response theory model, the subject of my research. Question difficulties are set by hand for the demo. Nothing you answer is stored or sent.' },
    links: [gh('Autoirt')] },
  { id: 'youtube', spine: 'YouTube Hits', name: 'YouTube viral prediction', kind: 'Machine learning', cover: 'red', hue: 'red', tall: 80,
    figure: '+0.105', means: 'AUC over a category-only baseline',
    text: 'Predicts, before publishing, whether a trending video will reach the top quarter for its month. The same frozen method was then tested in five other countries.',
    tech: ['XGBoost', 'scikit-learn', 'SHAP', 'FastAPI'],
    compare: [{ label: 'Model', show: '0.718', value: 0.718, mine: true }, { label: 'Category only', show: '0.613', value: 0.613 }], compareNote: 'Test AUC, US videos. Gain interval +0.067 to +0.146.',
    demo: { title: 'Can it spot the hit?', intro: 'Show the model 100 pairs of videos: one hit, one not. How often does it pick the hit? Try each country.', note: 'These are the test AUC scores, read as pairs out of 100. Data: Kaggle’s YouTube trending videos, 2017 to 2018.' },
    links: [gh('youtube-engagement-optimizer')] },
  { id: 'earnings', spine: 'Earnings Calls', name: 'Earnings call engine', kind: 'Research', cover: 'steel', hue: 'orange', tall: 98,
    figure: '6,156', means: 'real S&P 500 earnings calls',
    text: 'Asks whether the way managers talk predicts the next three days of a stock. A little: the edge is small, real, and comes from the language more than the financials.',
    tech: ['FinBERT', 'XGBoost', 'LangGraph', 'Streamlit'],
    compare: [{ label: 'Model', show: '0.541', value: 0.541, mine: true }, { label: 'Coin flip', show: '0.500', value: 0.5 }], compareNote: 'Walk-forward AUC. Interval 0.526 to 0.556. Continues a team capstone.',
    demo: { title: 'Can you out-guess my stock model?', intro: 'Read what managers told investors, then call the next three days. The model made its predictions without having seen these calls.', note: 'Summaries are mine, from seven S&P 500 calls between 2023 and 2025. For illustration only, not investment advice.' },
    links: [{ label: 'Full app', href: 'https://earning-intelligence.streamlit.app' }, gh('Earning-Intelligence')] },
  { id: 'memoirly', spine: 'Memoirly', name: 'Memoirly', kind: 'Full-stack app', cover: 'orange', hue: 'orange', tall: 84,
    figure: '10,287', means: 'films it can recommend',
    text: 'Name a film you love and it suggests what to watch next. A Python recommender, a Node gateway and a React site, with 227 automated tests.',
    tech: ['Python', 'Node.js', 'React', 'Docker'],
    compare: [{ label: 'Best picks', show: '45.6%', value: 0.456, mine: true }, { label: 'Most-rated films', show: '39.0%', value: 0.39 }], compareNote: 'Suggestions, out of 10, that were hidden favourites.',
    demo: { title: 'What should you watch next?', intro: 'Real suggestions from my recommender, trained on 9.3 million ratings. Switch the method and see how the answers change.', note: 'Film details and posters come from TMDB, and posters load from its servers. This product uses the TMDB API but is not endorsed or certified by TMDB. Ratings are from MovieLens.' },
    links: [gh('MRS')] },
  { id: 'datatrust', spine: 'DataTrust', name: 'DataTrust', kind: 'Data engineering', status: 'In progress', cover: 'white', hue: 'yellow', tall: 88,
    figure: '5,000', means: 'Hugging Face datasets profiled',
    text: 'People train models on datasets without knowing whether the license is real. DataTrust collects the facts, on the way to a trust score for each one.',
    tech: ['PySpark', 'DuckDB', 'Docker', 'pytest'],
    compare: [{ label: 'No license stated', show: '50%', value: 0.5, mine: true }, { label: 'No README', show: '39%', value: 0.39, mine: true }], compareNote: 'Top 5,000 datasets by downloads, October 2026.',
    demo: { title: 'How many datasets would you trust?', intro: 'Turn on what you’d want to know before training a model, and watch what’s left.', note: 'Collected by DataTrust on 18 October 2026. The checks are automatic, and passing them is not legal advice.' },
    links: [gh('Datatrust')] },
  { id: 'swarm', spine: 'Swarm Search', name: 'Hybrid swarm text classification', kind: 'Research', cover: 'deep', hue: 'orange', tall: 82,
    figure: '89.3%', means: 'test accuracy on AG News',
    text: 'Tunes a text classifier with algorithms borrowed from birds and wolves. The useful finding: plain grid search did just as well.',
    tech: ['TensorFlow/Keras', 'LSTM', 'PSO', 'GWO'],
    compare: [{ label: 'Swarm hybrid', show: '89.3%', value: 0.8934, mine: true }, { label: 'Grid search', show: '89.4%', value: 0.8936 }], compareNote: 'Test accuracy, news topic classification.',
    demo: { title: 'Watch a swarm search', intro: 'Tap the map to move the best spot. Sixteen searchers share what they find and close in on it.', note: 'A simplified map with two hills, not the real tuning run. On the real classifier, all five tuning methods scored between 89.1% and 89.4%.' },
    links: [gh('HybridSwarm_TextClassification')] },
  { id: 'laytime', spine: 'Laytime', name: 'Laytime Calculator', kind: 'Full-stack app', cover: 'pale', hue: 'red', tall: 95,
    figure: '30%', means: 'less manual calculation time',
    text: 'Built as a trainee at ArcelorMittal Nippon Steel India, where this was worked out by hand. The full app adds approvals that escalate with the amount, port cost splits and PDF reports.',
    tech: ['React', 'Django REST', 'PostgreSQL'],
    demo: { title: 'A ship is late. Who pays?', intro: 'Move the sliders to see how the money changes sides.', note: 'Allowed time is cargo ÷ 10,000 tonnes a day. Waiting counts at 50%. The formula is the real app’s; the ships and rates are made up.' },
    links: [gh('Industrial-Training')] },
];
