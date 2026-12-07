export interface UserBadge {
  id: string;
  name: string;
  icon: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface UserProgressData {
  itemsExplored: number;
  gamesCompleted: number;
  quizBestScore: number;
  bestStreak: number;
  recyclableCorrect: number;
  ewasteCorrect: number;
  unlockedBadges: string[]; // Badge IDs
}

const STORAGE_KEY = 'ecosort_user_progress_v1';

export const ALL_BADGES: UserBadge[] = [
  {
    id: 'first-sort',
    name: 'First Sort',
    icon: '🌱',
    description: 'Completed your first waste classification game.',
    unlocked: false,
  },
  {
    id: 'recycling-rookie',
    name: 'Recycling Rookie',
    icon: '♻️',
    description: 'Got 5 recyclable items correct.',
    unlocked: false,
  },
  {
    id: 'ewaste-expert',
    name: 'E-Waste Expert',
    icon: '🔋',
    description: 'Correctly classified 5 e-waste items.',
    unlocked: false,
  },
  {
    id: 'perfect-streak',
    name: 'Perfect Streak',
    icon: '🔥',
    description: 'Got 10 answers correct in a row.',
    unlocked: false,
  },
  {
    id: 'segregation-pro',
    name: 'Segregation Pro',
    icon: '🏆',
    description: 'Scored 90% or higher in a game or quiz.',
    unlocked: false,
  },
];

export function getUserProgress(): UserProgressData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        itemsExplored: 0,
        gamesCompleted: 0,
        quizBestScore: 0,
        bestStreak: 0,
        recyclableCorrect: 0,
        ewasteCorrect: 0,
        unlockedBadges: [],
      };
    }
    return JSON.parse(raw);
  } catch {
    return {
      itemsExplored: 0,
      gamesCompleted: 0,
      quizBestScore: 0,
      bestStreak: 0,
      recyclableCorrect: 0,
      ewasteCorrect: 0,
      unlockedBadges: [],
    };
  }
}

export function saveUserProgress(data: UserProgressData) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch {
    // Ignore storage issues
  }
}

export function resetUserProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export function recordExploredItem() {
  const current = getUserProgress();
  current.itemsExplored += 1;
  saveUserProgress(current);
}

export function updateProgressOnGameComplete(
  scorePercentage: number,
  streakAchieved: number,
  recyclablesCount: number = 0,
  ewasteCount: number = 0
) {
  const current = getUserProgress();
  current.gamesCompleted += 1;
  current.bestStreak = Math.max(current.bestStreak, streakAchieved);
  current.recyclableCorrect += recyclablesCount;
  current.ewasteCorrect += ewasteCount;

  // Check badges
  const newlyUnlocked = [...current.unlockedBadges];

  if (!newlyUnlocked.includes('first-sort') && current.gamesCompleted >= 1) {
    newlyUnlocked.push('first-sort');
  }
  if (!newlyUnlocked.includes('recycling-rookie') && current.recyclableCorrect >= 5) {
    newlyUnlocked.push('recycling-rookie');
  }
  if (!newlyUnlocked.includes('ewaste-expert') && current.ewasteCorrect >= 5) {
    newlyUnlocked.push('ewaste-expert');
  }
  if (!newlyUnlocked.includes('perfect-streak') && current.bestStreak >= 10) {
    newlyUnlocked.push('perfect-streak');
  }
  if (!newlyUnlocked.includes('segregation-pro') && scorePercentage >= 90) {
    newlyUnlocked.push('segregation-pro');
  }

  current.unlockedBadges = newlyUnlocked;
  saveUserProgress(current);
}

export function updateProgressOnQuizComplete(scoreOutOf10: number) {
  const current = getUserProgress();
  const percentage = (scoreOutOf10 / 10) * 100;
  current.quizBestScore = Math.max(current.quizBestScore, percentage);
  current.gamesCompleted += 1;

  const newlyUnlocked = [...current.unlockedBadges];
  if (!newlyUnlocked.includes('first-sort')) {
    newlyUnlocked.push('first-sort');
  }
  if (!newlyUnlocked.includes('segregation-pro') && percentage >= 90) {
    newlyUnlocked.push('segregation-pro');
  }

  current.unlockedBadges = newlyUnlocked;
  saveUserProgress(current);
}

export function getAllBadgesWithStatus(): UserBadge[] {
  const current = getUserProgress();
  return ALL_BADGES.map((badge) => ({
    ...badge,
    unlocked: current.unlockedBadges.includes(badge.id),
  }));
}

