export type Hue = 'red' | 'orange' | 'yellow';
export type Project = {
  id: string; spine: string; name: string; kind: string; status?: string;
  /** cover: colour of the book. hue: accent used inside it. tall: height on the shelf, in %. */
  cover: string; hue: Hue; tall: number;
  figure: string; means: string; text: string; tech: string[];
  compare?: { label: string; show: string; value: number; mine?: boolean }[]; compareNote?: string;
  demo: { title: string; intro: string; note: string };
  /** The technical scores. Everything else is written for readers with no technical background. */
  engineers: string;
  links: { label: string; href: string }[];
};
const gh = (r: string) => ({ label: 'See the code', href: `https://github.com/Shalin056/${r}` });

// Figures come from each repo's README or results files, except AutoIRT's, which come from the GitHub profile.
export const projects: Project[] = [
  { id: 'autoirt', spine: 'Exam Questions', name: 'Can AI tell how hard an exam question is?', kind: 'AutoIRT, university research', status: 'Paper being written', cover: 'yellow', hue: 'yellow', tall: 92,
    figure: '35–40%', means: 'less error, once I found and fixed the step where the AI went wrong',
    text: 'Online exams must know how hard each question is to score people fairly. Finding out normally takes hundreds of students. I tested an AI shortcut that promises to do it with far fewer.',
    tech: ['Python', 'NumPy', 'SciPy', 'AutoGluon'],
    demo: { title: 'Try a smart quiz', intro: 'Answer five short questions. No math or coding needed. After each answer, the page updates its guess of how good your eye for data is.', note: 'Real online exams work in a similar way. I set the difficulty of these questions by hand. Your answers are not saved or sent anywhere.' },
    engineers: 'The quiz runs a three-parameter item response theory model. Against AutoGluon on held-out answers, log-loss was 0.4746 to 0.4942 (lower is better). The error reduction comes from a 100-run simulation.',
    links: [gh('Autoirt')] },
  { id: 'youtube', spine: 'YouTube Hits', name: 'Spotting hit videos before they are posted', kind: 'YouTube viral prediction', cover: 'red', hue: 'red', tall: 80,
    figure: '72 out of 100', means: 'times it picks the hit from a pair of videos',
    text: 'Some trending YouTube videos get far more views than others. My model predicts which ones, using only what is known before a video goes up: its topic, its tags, its timing and how the channel did before.',
    tech: ['XGBoost', 'scikit-learn', 'SHAP', 'FastAPI'],
    compare: [{ label: 'My model', show: '72', value: 0.718, mine: true }, { label: 'Knowing only the topic', show: '61', value: 0.613 }, { label: 'Guessing', show: '50', value: 0.5 }], compareNote: 'Right picks out of 100 pairs of US videos.',
    demo: { title: 'Can it spot the hit?', intro: 'Imagine showing the model 100 pairs of videos. In each pair, one became a hit and one did not. How often does it pick the hit? Choose a country to see.', note: 'A “hit” is a video in the top quarter for views that month. The videos are real, from YouTube’s trending lists in 2017 and 2018.' },
    engineers: 'Pairs out of 100 are the test AUC. In the US that is 0.718, against 0.613 for category only: a gain of 0.105, with a 95% interval of 0.067 to 0.146.',
    links: [gh('youtube-engagement-optimizer')] },
  { id: 'earnings', spine: 'Stock Moves', name: 'Do a company’s words hint at its stock price?', kind: 'Earnings Intelligence, research', cover: 'steel', hue: 'orange', tall: 98,
    figure: '6,156', means: 'real company calls studied',
    text: 'Every three months, big companies hold a call to tell investors how business is going. I tested whether the way their leaders talk hints at what the stock does next. It does, but only a little.',
    tech: ['FinBERT', 'XGBoost', 'LangGraph', 'Streamlit'],
    compare: [{ label: 'My model', show: '52.9%', value: 0.529, mine: true }, { label: 'Always guessing “up”', show: '50.6%', value: 0.506 }], compareNote: 'How often each was right, over 5,559 calls. Stocks are very hard to predict, so even a small edge is unusual.',
    demo: { title: 'Can you beat my stock model?', intro: 'Read what each company told investors. Then guess whether its stock did better or worse than the market over the next three days. My model made its guesses without knowing the answers.', note: '“The market” here means the S&P 500, which tracks about 500 large US companies. I wrote the summaries from seven real calls between 2023 and 2025. This is a demo, not investment advice.' },
    engineers: 'Walk-forward AUC is 0.541, with a 95% interval of 0.526 to 0.556. This continues a team capstone at Arizona State University.',
    links: [{ label: 'Open the full app', href: 'https://earning-intelligence.streamlit.app' }, gh('Earning-Intelligence')] },
  { id: 'memoirly', spine: 'Movie Picks', name: 'What should you watch next?', kind: 'Memoirly, a website', cover: 'orange', hue: 'orange', tall: 84,
    figure: '10,287', means: 'films it can suggest',
    text: 'Tell Memoirly a film you love and it suggests others you will probably enjoy. Behind it are three parts: one picks the films, one is the website you see, and one connects the two.',
    tech: ['Python', 'Node.js', 'React', 'Docker'],
    compare: [{ label: 'Memoirly', show: '45.6%', value: 0.456, mine: true }, { label: 'Just showing popular films', show: '39.0%', value: 0.39 }], compareNote: 'I hid some films that people loved, then checked how many of the suggestions were among them.',
    demo: { title: 'Pick a film you love', intro: 'These are real suggestions from my website. It learned from 9.3 million ratings by real people. Switch between the three ways of choosing to see how the list changes.', note: 'Film details and posters come from TMDB, and posters load from its servers. This product uses the TMDB API but is not endorsed or certified by TMDB. Ratings are from MovieLens.' },
    engineers: 'The percentages are precision at 10, measured on 998 people. The project has 227 automated tests.',
    links: [gh('MRS')] },
  { id: 'datatrust', spine: 'DataTrust', name: 'Is this data safe to use?', kind: 'DataTrust, a checking tool', status: 'In progress', cover: 'white', hue: 'yellow', tall: 88,
    figure: '5,000', means: 'public datasets checked so far',
    text: 'AI learns from collections of examples called datasets. Anyone can share one online, but many do not say where the data came from or who may use it. DataTrust checks, so people know before they build on it.',
    tech: ['PySpark', 'DuckDB', 'Docker', 'pytest'],
    compare: [{ label: 'Never say who may use them', show: '50%', value: 0.5, mine: true }, { label: 'Have no description at all', show: '39%', value: 0.39, mine: true }], compareNote: 'Of the 5,000 most downloaded datasets on Hugging Face, a popular site for sharing AI data. October 2026.',
    demo: { title: 'How many would you trust?', intro: 'Imagine choosing data for an AI project. Switch on the things you would want to know first, and watch how many datasets are left.', note: 'DataTrust collected this on 18 October 2026. The checks are automatic, and passing them is not legal advice.' },
    engineers: 'License here covers both tags and README text. Collected from the Hugging Face API and cleaned with a Spark job.',
    links: [gh('Datatrust')] },
  { id: 'swarm', spine: 'Swarm Search', name: 'Can AI learn from birds and wolves?', kind: 'Hybrid swarm text classification, research', cover: 'deep', hue: 'orange', tall: 82,
    figure: '89.3%', means: 'of news articles sorted into the right topic',
    text: 'An AI program has settings, a bit like the dials on a radio, and finding good ones takes many tries. I copied how birds and wolves search in groups to find them. A simple, orderly search did just as well.',
    tech: ['TensorFlow/Keras', 'LSTM', 'Particle swarm', 'Grey wolf'],
    compare: [{ label: 'Searching like birds and wolves', show: '89.3%', value: 0.8934, mine: true }, { label: 'Simple, orderly search', show: '89.4%', value: 0.8936 }], compareNote: 'News articles sorted correctly.',
    demo: { title: 'Watch a flock search', intro: 'The white cross marks the best spot on this map. Sixteen birds look for it and tell each other what they find. Tap anywhere to move the cross.', note: 'This is a simplified picture of the idea. In the real project, all five ways of searching scored between 89.1% and 89.4%.' },
    engineers: 'An LSTM on AG News, tuned with particle swarm, grey wolf and a hybrid of the two, against grid search and random search.',
    links: [gh('HybridSwarm_TextClassification')] },
  { id: 'laytime', spine: 'Late Ships', name: 'A ship is late. Who pays?', kind: 'Laytime Calculator, a work app', cover: 'pale', hue: 'red', tall: 95,
    figure: '30%', means: 'less time spent working it out by hand',
    text: 'When a company hires a cargo ship, it gets a set number of days in port. Stay longer and it pays extra. Finish early and it earns money back. I built the app that does the math for a steel company in India.',
    tech: ['React', 'Django REST', 'PostgreSQL'],
    demo: { title: 'Move the sliders, see who pays', intro: 'Change the cargo, the waiting and the weather. The answer updates straight away.', note: 'The ship is allowed one day for every 10,000 tonnes of cargo, and waiting days count as half. The math is the same as in the real app. The ships and prices are made up.' },
    engineers: 'The money owed for a late ship is called demurrage, the money earned for an early one is despatch, and the time allowed is laytime. Built during an internship at ArcelorMittal Nippon Steel India.',
    links: [gh('Industrial-Training')] },
];
