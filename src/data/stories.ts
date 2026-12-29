export type Story = { problem: string; did: string[]; learned: string; limit: string };

// Facts come from each project's own README, handbook and results files.
// AutoIRT's headline results come from the GitHub profile.
export const stories: Record<string, Story> = {
  autoirt: {
    problem: 'Adaptive tests, like online language exams, need to know how hard every question is. That usually takes hundreds of real answers per question. AutoIRT promises a shortcut: estimate the difficulty from the question’s content.',
    did: [
      'Rebuilt the published method in Python and tested it on two public datasets with 5 million answers.',
      'Ran 100 simulations where the true difficulty is known, so mistakes can be measured directly.',
      'Traced the bias to one step, the model fitting. Correcting it cut the error by 35 to 40%.',
    ],
    learned: 'Real answers are hard to replace. Accuracy levels off at about 20 answers per question. With no answers at all, the method ranks questions only 31 to 45% as well as it does with them.',
    limit: 'A first-author paper is still in preparation, so these results have not been peer reviewed.',
  },
  youtube: {
    problem: 'Creators find out whether a video worked after it is published. I wanted to know how much you can tell before, from the category, the tags, the timing and the channel’s past.',
    did: [
      'Threw out my first score of 0.771. Each video’s own views had leaked into its inputs.',
      'Wrote the test rules down in advance, then trained on earlier videos and tested on later ones.',
      'Ran the same method in five more countries with nothing re-tuned. It beat the baseline in all five.',
    ],
    learned: 'How big a channel’s past videos were matters far more than how many it posted. And an honest 0.718 is worth more than a leaky 0.771.',
    limit: 'Every video in the data had already trended. The model ranks trending videos; it can’t say whether any upload will trend.',
  },
  earnings: {
    problem: 'When a company reports earnings, investors get the numbers straight away. Does the way managers talk about them add anything?',
    did: [
      'Continued a five-person ASU capstone on my own, with a new evaluation, model pipeline and app.',
      'Fixed two inherited bugs: about 26% of calls were cut off near the start, and the sentiment labels were in the wrong order.',
      'Tested only on calls that came after the training period, and put a margin of error on every score.',
    ],
    learned: 'The language carries a small, real signal, while the financials alone barely beat a coin flip. Fixing the data helped more than changing the model, and simple logistic regression kept up with XGBoost.',
    limit: 'The edge is small and measured before trading costs. It is not a trading strategy.',
  },
  memoirly: {
    problem: 'This began as a college project in 2023: three scattered copies, films only up to 2017, and about three seconds of waiting for each list.',
    did: [
      'Rebuilt it in 2026 as one project with a recommender, a gateway and a website. A new list now takes about 0.1 seconds.',
      'Gave rare words more weight, so films full of everyday words stopped matching everything.',
      'Compared each rating with that person’s own average, so blockbusters stopped looking similar to every film.',
    ],
    learned: 'How you combine two good methods matters as much as the methods. Averaging their rankings got 19% of suggestions right. Letting fans’ ratings lead got 45.6%.',
    limit: 'The ratings end in October 2023, so newer films are matched on story and cast alone.',
  },
  datatrust: {
    problem: 'Anyone can upload a dataset to Hugging Face, and nobody checks the license or where the data came from. A dataset marked free to use may be built from one that isn’t.',
    did: [
      'Collected the 5,000 most downloaded datasets and cleaned them with Spark.',
      'Traced which datasets were built from others, and flagged 12 whose license seems to conflict with its source.',
      'Ran the text processing in two engines and compared them. Emoji and symbols made 324 of 3,047 pages differ; now none do.',
    ],
    learned: 'Popular doesn’t mean trustworthy: about a third of the top 5,000 probably aren’t datasets at all. And a wrong warning is an accusation, so I chose rules that miss some links over rules that guess.',
    limit: 'When it names a source it is right 76% of the time, and it finds about half of them, measured against labels made by an AI assistant. The trust score itself isn’t built yet.',
  },
  swarm: {
    problem: 'Every model has settings to tune, and each attempt means training it again. Can a search inspired by birds and wolves find better settings than simply trying a grid?',
    did: [
      'Built particle swarm, grey wolf and a hybrid of the two to tune a news classifier.',
      'Searched on a 10% sample to keep it affordable, then retrained the best settings on the full training data.',
      'Compared them with grid search and random search on the same test articles.',
    ],
    learned: 'All five methods landed within 0.3 points of each other, and the model already scored 88.5 to 89.2% before any tuning. Check how much tuning can gain before picking a cleverer search.',
    limit: 'The searches were small, with five searchers and five rounds each. A longer search might separate them.',
  },
  laytime: {
    problem: 'A ship gets a fixed time in port. Run over and the company pays; finish early and it earns. This was worked out by hand, so it was slow, easy to get wrong and hard to track.',
    did: [
      'Turned the contract rules into one formula on the server, so everyone gets the same answer.',
      'Built the forms, database and reports, with a choice of how much each delay counts.',
      'Added approvals that grow with the amount: the CEO joins at ₹1 crore (10 million rupees), and the CFO at ₹5 crore.',
    ],
    learned: 'How to turn a real business process into software. The sums were the easy part. Shipping rules, approvals and the company’s existing systems shaped most of the design.',
    limit: 'It was tested by hand with 14 test cases. Automated tests, starting with the calculation, are the first thing I would add.',
  },
};
