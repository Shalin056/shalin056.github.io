export type Certificate = { name: string; from: string; what: string; verify?: string };
const claude = 'https://academy.claude.com/verify/';

// Names and dates come from the certificates themselves, and Google's from LinkedIn.
export const exams: Certificate[] = [
  { name: 'Data Science Professional', from: 'Oracle, October 2025', what: 'Building AI models and running them online.' },
  { name: 'Generative AI Professional', from: 'Oracle, October 2025', what: 'Working with AI that writes and answers questions.' },
  { name: 'AI Foundations Associate', from: 'Oracle, August 2025', what: 'The main ideas behind AI.' },
  { name: 'Software Engineer', from: 'HackerRank, August 2025', what: 'A test of coding and problem solving.', verify: 'https://www.hackerrank.com/certificates/316b29792ea7' },
  { name: 'Python (Basic)', from: 'HackerRank, August 2025', what: 'A test of Python, the language I use most for AI.', verify: 'https://www.hackerrank.com/certificates/fa2492ec8e7f' },
];
export const courses: Certificate[] = [
  { name: 'Claude Code in Action', from: 'Claude Academy, December 2026', what: 'Using an AI assistant to help write software.', verify: claude + '08d0e5f3d214d3b4e8ecc02a3dddc412' },
  { name: 'Claude Code 101', from: 'Claude Academy, December 2026', what: 'The basics of the same tool.', verify: claude + '4f2498e92f44ee2d1810ea8126889c86' },
  { name: 'Introduction to Claude Cowork', from: 'Claude Academy, December 2026', what: 'Handing everyday office tasks to AI.', verify: claude + '142207d1c4e91dbb375337d0f3a0a999' },
  { name: 'Claude 101', from: 'Claude Academy, December 2026', what: 'Using an AI assistant well.', verify: claude + '5ffcdcfa7e47eb607f5ce60c6687420d' },
  { name: 'AWS Academy Cloud Foundations', from: 'AWS Academy, September 2023', what: 'A 20-hour course on running software on Amazon’s computers.', verify: 'https://www.credly.com/go/QuBKoYHR' },
  { name: 'Cloud Computing Fundamentals', from: 'Google, November 2026', what: 'What the cloud is and why companies use it. Part of Google Cloud Computing Foundations.' },
];
