export type Story = { problem: string; did: string[]; learned: string; limit: string };

// Facts come from each project's own README, handbook and results files.
// AutoIRT's headline results come from the GitHub profile.
export const stories: Record<string, Story> = {
  autoirt: {
    problem: 'Some online exams, like English tests, choose each question based on your last answer. To be fair, they must know how hard every question is. That usually means trying it on hundreds of people first. A method called AutoIRT promises a shortcut: let AI estimate it from the question itself.',
    did: [
      'Rebuilt the method myself and tested it on two public collections with 5 million real answers.',
      'Ran 100 made-up exams where I already knew the right answer, so I could measure every mistake.',
      'Found the one step causing most of the trouble. Correcting it cut the error by 35 to 40%.',
    ],
    learned: 'AI cannot fully replace real people here. With about 20 real answers per question, it does about as well as it ever will. With none, it is far less reliable.',
    limit: 'I am still writing the paper, so other scientists have not checked these results yet.',
  },
  youtube: {
    problem: 'People who make videos only find out if one worked after they post it. I wanted to see how much you can tell beforehand, from the topic, the tags, the timing and how the channel did before.',
    did: [
      'Threw out my first, better-looking score. The model had accidentally been shown part of the answer.',
      'Wrote down the test rules before starting, then tested only on videos newer than the ones it learned from.',
      'Repeated the test in five more countries without changing anything. It beat the simple guess in all five.',
    ],
    learned: 'What matters most is how popular a channel’s earlier videos were, not how many it posted. And an honest score is worth more than a high one.',
    limit: 'Every video here had already made YouTube’s trending list. The model cannot say whether a brand-new video will get that far.',
  },
  earnings: {
    problem: 'When a company shares its results, everyone sees the numbers at the same moment. I wanted to know whether the way its leaders talk tells you anything extra.',
    did: [
      'Took a five-person university project and rebuilt it on my own, with stricter tests and a new app.',
      'Fixed two hidden mistakes. About a quarter of the calls were cut off near the start, and the labels for good and bad tone were mixed up.',
      'Tested only on calls that came later than the ones it learned from, so it could never peek ahead.',
    ],
    learned: 'The words do carry a small, real hint. The numbers alone were barely better than a coin flip. Fixing mistakes in the data helped more than using a fancier model.',
    limit: 'The edge is small, and it ignores the cost of buying and selling. Please do not trade on it.',
  },
  memoirly: {
    problem: 'This began as a college project in 2023. It existed in three messy copies, knew no films made after 2017, and took about three seconds to answer.',
    did: [
      'Rebuilt it in 2026 as one clean website that answers in about a tenth of a second.',
      'Taught it to care less about everyday words, so films stopped matching just because their descriptions sounded alike.',
      'Adjusted for generous and strict raters, so the biggest hits stopped looking similar to everything.',
    ],
    learned: 'Mixing two good methods can go badly if you mix them the wrong way. My first mix got 19% of suggestions right. Letting other fans’ ratings lead got 45.6%.',
    limit: 'The ratings stop in October 2023, so newer films are matched only by their story and cast.',
  },
  datatrust: {
    problem: 'Anyone can upload data to a public site, and nobody checks who really owns it. Data marked “free to use” may be copied from data that is not. A company that builds on it could be in trouble without knowing.',
    did: [
      'Collected and cleaned the details of the 5,000 most downloaded datasets.',
      'Traced which ones were made from others, and flagged 12 whose rules seem to clash with the original’s.',
      'Processed everything with two separate programs to check they agree. At first 324 of 3,047 descriptions came out differently. Now none do.',
    ],
    learned: 'Popular does not mean trustworthy. About a third of the 5,000 probably are not datasets at all. A false warning also hurts someone’s name, so I would rather miss a problem than accuse unfairly.',
    limit: 'When it names where data came from, it is right about 76% of the time, and it finds about half of the cases. An AI assistant helped make the answer key for that test. The overall trust score is not built yet.',
  },
  swarm: {
    problem: 'Every new setting you try means teaching the AI program again, which is slow. Birds and wolves find food by searching together. Could copying them find good settings better than simply working through a list?',
    did: [
      'Built three searches: one that acts like birds, one like wolves, and one that mixes both.',
      'Tried settings on a small share of the articles to save time, then taught the program properly with the best ones.',
      'Compared them with two simple searches: working through a list, and picking at random.',
    ],
    learned: 'All five came out almost equal, because the program was already good before any tuning. Check how much there is to gain before reaching for the clever option.',
    limit: 'These were small searches. A much longer one might show a clearer winner.',
  },
  laytime: {
    problem: 'Staff worked out these payments by hand for every ship. It was slow, one wrong date changed the amount, and it was hard to see who had approved what.',
    did: [
      'Turned the contract rules into one calculation, so everyone gets the same answer.',
      'Built the forms, the records and the reports, and let staff choose how much each delay counts.',
      'Added approval steps, so bigger payments also need a yes from more senior people, such as the CEO.',
    ],
    learned: 'The math was the easy part. Most of the work was understanding how the company really does things: shipping rules, approvals and the systems it already used.',
    limit: 'I checked it by hand with 14 example cases. Adding automatic checks is the first thing I would do next.',
  },
};
