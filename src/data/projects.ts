export const kinds = ['Research', 'Machine learning', 'Software'] as const;
export type Kind = (typeof kinds)[number];
export type Project = {
  id: string; name: string; kinds: Kind[]; status?: string; figure: string; means: string; text: string; tech: string[];
  compare?: { label: string; show: string; value: number; mine?: boolean }[]; compareNote?: string;
  links: { label: string; href: string }[];
};
const gh = (r: string) => ({ label: 'Code', href: `https://github.com/Shalin056/${r}` });

// Figures come from each repo's README or results files, except AutoIRT's, which come from the GitHub profile.
export const projects: Project[] = [
  { id: 'autoirt', name: 'AutoIRT research', kinds: ['Research', 'Machine learning'], status: 'Paper in preparation', figure: '35–40%', means: 'less error after tracing the bias to one step',
    text: 'A stress test of a method that estimates how hard a test question is from its content. It works with answers. On brand-new questions it does no better than logistic regression.',
    tech: ['Python', 'NumPy', 'SciPy', 'AutoGluon'],
    compare: [{ label: 'This work', show: '0.4746', value: 0.4746, mine: true }, { label: 'AutoGluon', show: '0.4942', value: 0.4942 }], compareNote: 'Log-loss on held-out answers. Lower is better.', links: [gh('Autoirt')] },
  { id: 'youtube', name: 'YouTube viral prediction', kinds: ['Machine learning'], figure: '+0.105', means: 'AUC over a category-only baseline',
    text: 'Predicts, before publishing, whether a trending video will reach the top quarter for its month. The same frozen method then held up in five other countries.',
    tech: ['XGBoost', 'scikit-learn', 'SHAP', 'FastAPI'],
    compare: [{ label: 'Model', show: '0.718', value: 0.718, mine: true }, { label: 'Category only', show: '0.613', value: 0.613 }], compareNote: 'Test AUC, US videos. Gain interval +0.067 to +0.146.', links: [gh('youtube-engagement-optimizer')] },
  { id: 'earnings', name: 'Earnings call engine', kinds: ['Research', 'Machine learning'], figure: '6,156', means: 'real S&P 500 earnings calls',
    text: 'Asks whether the way managers talk predicts the next three days of a stock. A little: the edge is small, real, and comes from the language more than the financials.',
    tech: ['FinBERT', 'XGBoost', 'LangGraph', 'Streamlit'],
    compare: [{ label: 'Model', show: '0.541', value: 0.541, mine: true }, { label: 'Coin flip', show: '0.500', value: 0.5 }], compareNote: 'Walk-forward AUC. Interval 0.526 to 0.556. Continues a team capstone.', links: [{ label: 'Try the demo', href: '#stocks' }, { label: 'Full app', href: 'https://earning-intelligence.streamlit.app' }, gh('Earning-Intelligence')] },
  { id: 'memoirly', name: 'Memoirly', kinds: ['Machine learning', 'Software'], figure: '10,287', means: 'films it can recommend',
    text: 'Name a film you love and it suggests what to watch next. A Python recommender, a Node gateway and a React site, with 227 automated tests.',
    tech: ['Python', 'Node.js', 'React', 'Docker'],
    compare: [{ label: 'Best picks', show: '45.6%', value: 0.456, mine: true }, { label: 'Most-rated films', show: '39.0%', value: 0.39 }], compareNote: 'Suggestions, out of 10, that were hidden favourites.', links: [{ label: 'Try the demo', href: '#films' }, gh('MRS')] },
  { id: 'datatrust', name: 'DataTrust', kinds: ['Software'], status: 'In progress', figure: '5,000', means: 'Hugging Face datasets profiled',
    text: 'People train models on datasets without knowing whether the license is real. DataTrust collects the facts, on the way to a trust score for each one.',
    tech: ['PySpark', 'DuckDB', 'Docker', 'pytest'],
    compare: [{ label: 'No license stated', show: '50%', value: 0.5, mine: true }, { label: 'No README', show: '39%', value: 0.39, mine: true }], compareNote: 'Top 5,000 datasets by downloads, October 2026.', links: [{ label: 'Try the demo', href: '#datasets' }, gh('Datatrust')] },
  { id: 'swarm', name: 'Hybrid swarm text classification', kinds: ['Research', 'Machine learning'], figure: '89.3%', means: 'test accuracy on AG News',
    text: 'Tunes a text classifier with algorithms borrowed from birds and wolves. The useful finding: plain grid search did just as well.',
    tech: ['TensorFlow/Keras', 'LSTM', 'PSO', 'GWO'],
    compare: [{ label: 'Swarm hybrid', show: '89.3%', value: 0.8934, mine: true }, { label: 'Grid search', show: '89.4%', value: 0.8936 }], compareNote: 'Test accuracy, news topic classification.', links: [gh('HybridSwarm_TextClassification')] },
  { id: 'laytime-app', name: 'Laytime Calculator', kinds: ['Software'], figure: '30%', means: 'less manual calculation time',
    text: 'The full app behind the ship above, built as a trainee at ArcelorMittal Nippon Steel India. It adds approvals that escalate with the amount, port cost splits and PDF reports.',
    tech: ['React', 'Django REST', 'PostgreSQL'], links: [{ label: 'Try the demo', href: '#laytime' }, gh('Industrial-Training')] },
];
