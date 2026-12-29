import type { Item } from '../lib/irt.ts';
// Difficulty (b) and discrimination (a) are set by hand for illustration, not calibrated.
export type Question = Item & { q: string; options: string[]; answer: number; why: string };
const c = 0.25;
export const questions: Question[] = [
  { a: 1.6, b: -1.8, c, q: 'A model scores 99% on its training data and 60% on new data. What happened?', options: ['It underfit', 'It overfit', 'It needs more features', 'It is well calibrated'], answer: 1, why: 'It memorised the training data instead of learning the pattern.' },
  { a: 1.7, b: -1.2, c, q: '95% of emails are not spam. A filter that never flags anything has what accuracy?', options: ['0%', '5%', '50%', '95%'], answer: 3, why: 'That is why I show a baseline next to my scores.' },
  { a: 1.7, b: -0.6, c, q: 'What ROC-AUC do you get from random guessing?', options: ['0', '0.25', '0.5', '1'], answer: 2, why: 'So my earnings-call model, at 0.541, has a small edge and not a big one.' },
  { a: 1.8, b: -0.1, c, q: 'You are predicting next month from past months. How should you split the data?', options: ['Train on earlier months, test on later ones', 'Shuffle, then split 80/20', 'Test on the training months', 'Pick the split with the best score'], answer: 0, why: 'A shuffled split lets the model peek at the future. My YouTube model is tested on later videos only.' },
  { a: 1.8, b: 0.4, c, q: 'You test 20 useless features at p < 0.05. How many do you expect to look significant?', options: ['None', 'About 1', 'About 5', 'About 10'], answer: 1, why: '20 × 0.05 = 1. Test enough things and something will look real.' },
  { a: 1.8, b: 0.8, c, q: 'To predict a video’s views, you use its channel’s average views, including that video. What is wrong?', options: ['Nothing', 'Too few features', 'The answer leaks into the input', 'Averages are always biased'], answer: 2, why: 'Target leakage. An early version of my YouTube model had this exact bug.' },
  { a: 1.8, b: 1.2, c, q: 'Your new model’s AUC gain has a 95% interval of −0.01 to +0.05. What can you say?', options: ['It is better', 'It is worse', 'The two are identical', 'The data cannot rule out no gain'], answer: 3, why: 'Zero is inside the interval, so the gain is not established. It is not disproved either.' },
  { a: 1.9, b: 1.6, c, q: 'A model ranks cases well, but its probabilities run too high. What fixes that without changing its AUC?', options: ['An increasing rescale of its scores', 'A higher decision threshold', 'Dropping the positives', 'Nothing can'], answer: 0, why: 'AUC depends only on order, so a strictly increasing recalibration leaves it alone.' },
  { a: 1.9, b: 2.1, c, q: 'In item response theory, what does a highly discriminating question do?', options: ['Is hard for everyone', 'Is easy to guess', 'Sharply separates people just above and below its difficulty', 'Favours one group of people'], answer: 2, why: 'Those questions narrow the curve fastest, so this quiz looks for them.' },
];
