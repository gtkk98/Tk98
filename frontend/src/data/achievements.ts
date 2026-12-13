export interface Achievement {
  title: string;
  provider: string;
  completed: string;
  credentialUrl?: string;
}

// Add completed courses and certifications here; leave the list empty until ready.
export const achievements: Achievement[] = [
  {
    title: 'CI/CD Pipelines',
    provider: 'DevOpsPath',
    completed: '2026',
    credentialUrl: 'https://devopspath.io/profile'
  },
  {
    title: 'Machine Learning for Everybody – Full Course',
    provider: 'freecodecamp.org - Kylie Ying',
    completed: '2026',
    credentialUrl: 'https://www.freecodecamp.org/tk_98'
  },
  {
    title: 'Git Fundamentals',
    provider: 'DevOpsPath',
    completed: '2026',
    credentialUrl: 'https://devopspath.io/profile'
  },
];
