// Test AUC per country, from the youtube-engagement-optimizer handbook.
export const countries = [
  { name: 'United States', videos: 6351, model: 0.718, base: 0.613, note: 'The country the method was developed on.' },
  { name: 'Canada', videos: 24427, model: 0.871, base: 0.627, note: 'First replication. Nothing was re-tuned.' },
  { name: 'Great Britain', videos: 3272, model: 0.749, base: 0.65, note: 'First replication. The smallest dataset of the six.' },
  { name: 'Germany', videos: 29627, model: 0.915, base: 0.602, note: 'Never loaded before the final check.' },
  { name: 'France', videos: 30581, model: 0.888, base: 0.624, note: 'Never loaded before the final check.' },
  { name: 'India', videos: 16307, model: 0.914, base: 0.692, note: 'Never loaded before the final check.' },
];
