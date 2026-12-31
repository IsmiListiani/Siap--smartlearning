export type AppStage = 'loading' | 'start' | 'app';

export type PageId = 'beranda' | 'materi' | 'video' | 'quiz' | 'game' | 'petunjuk';

export interface ModuleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: {
    title: string;
    body: string;
  };
}

export interface ModuleExample {
  situation: string;
  response: string;
  lesson: string;
}

export interface ModuleSource {
  label: string;
  organization: string;
  url: string;
}

export interface LearningModule {
  id: string;
  number: number;
  title: string;
  shortTitle: string;
  description: string;
  estimatedRead: string;
  image: string;
  imageAlt: string;
  accentColor: string;
  objectives: string[];
  sections: ModuleSection[];
  examples: ModuleExample[];
  summary: string[];
  sources: ModuleSource[];
}

export interface LearningVideo {
  id: string;
  youtubeId: string;
  moduleId: string;
  moduleNumber: number;
  title: string;
  channel: string;
  durationLabel: string;
  category: string;
  description: string;
  summary: string[];
  sourceUrl: string;
  thumbnailFallbackImage: string;
}

export interface QuizQuestion {
  id: string;
  moduleId: string;
  moduleNumber: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface GameChallenge {
  id: string;
  scenario: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  successFeedback: string;
  retryFeedback: string;
  points: number;
}

export interface GameLevel {
  level: number;
  id: string;
  title: string;
  theme: string;
  subtitle: string;
  storyIntro: string;
  mapX: number;
  mapY: number;
  accent: string;
  challenges: GameChallenge[];
}

export interface QuizResultRecord {
  dateIso: string;
  correct: number;
  total: number;
  score: number;
}

export interface UserProgress {
  playerName: string;
  readModules: string[];
  lastModuleId: string | null;
  watchedVideos: string[];
  quizBestScore: number | null;
  quizLastResult: QuizResultRecord | null;
  quizAttempts: number;
  gameLevelStars: Record<number, number>;
  gameLevelScores: Record<number, number>;
  questExp: number;
  questCoins: number;
  questBadges: string[];
  questMissionsDone: string[];
  totalPoints: number;
  totalStars: number;
}
