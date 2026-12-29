// Test AUC per country, from the youtube-engagement-optimizer handbook.
export const countries = [
  { name: 'United States', videos: 6351, model: 0.718, base: 0.613, note: 'I developed the method on US videos.' },
  { name: 'Canada', videos: 24427, model: 0.871, base: 0.627, note: 'A new country, with nothing about the method changed.' },
  { name: 'Great Britain', videos: 3272, model: 0.749, base: 0.65, note: 'A new country, with nothing changed, and the smallest set of videos.' },
  { name: 'Germany', videos: 29627, model: 0.915, base: 0.602, note: 'I kept this country aside and opened it only for the final test.' },
  { name: 'France', videos: 30581, model: 0.888, base: 0.624, note: 'I kept this country aside and opened it only for the final test.' },
  { name: 'India', videos: 16307, model: 0.914, base: 0.692, note: 'I kept this country aside and opened it only for the final test.' },
];
