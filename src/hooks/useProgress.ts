import { useCallback, useEffect, useMemo, useState } from 'react';
import { LEARNING_MODULES } from '../data/modules';
import { LEARNING_VIDEOS } from '../data/videos';
import { GAME_LEVELS } from '../data/game';
import { QuizResultRecord, UserProgress } from '../types/app';

const STORAGE_KEY = 'siap_learning_progress_v1';

const INITIAL_PROGRESS: UserProgress = {
  playerName: 'Pelajar',
  readModules: [],
  lastModuleId: null,
  watchedVideos: [],
  quizBestScore: null,
  quizLastResult: null,
  quizAttempts: 0,
  gameLevelStars: {},
  gameLevelScores: {},
  questExp: 0,
  questCoins: 0,
  questBadges: [],
  questMissionsDone: [],
  totalPoints: 0,
  totalStars: 0,
};

function recalcTotals(p: UserProgress): UserProgress {
  const modulePoints = p.readModules.length * 100;
  const videoPoints = p.watchedVideos.length * 50;
  const quizPoints = p.quizBestScore !== null ? Math.round(p.quizBestScore * 3) : 0;
  const gamePoints = Object.values(p.gameLevelScores).reduce((sum, s) => sum + s, 0);
  const totalStars = Object.values(p.gameLevelStars).reduce((sum, s) => sum + s, 0);
  return {
    ...p,
    totalPoints: modulePoints + videoPoints + quizPoints + gamePoints,
    totalStars,
  };
}

function loadProgress(): UserProgress {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROGRESS;
    const parsed = JSON.parse(raw) as Partial<UserProgress>;
    return recalcTotals({
      ...INITIAL_PROGRESS,
      ...parsed,
      readModules: Array.isArray(parsed.readModules) ? parsed.readModules : [],
      watchedVideos: Array.isArray(parsed.watchedVideos) ? parsed.watchedVideos : [],
      gameLevelStars: parsed.gameLevelStars && typeof parsed.gameLevelStars === 'object' ? parsed.gameLevelStars : {},
      gameLevelScores: parsed.gameLevelScores && typeof parsed.gameLevelScores === 'object' ? parsed.gameLevelScores : {},
      questExp: typeof parsed.questExp === 'number' && Number.isFinite(parsed.questExp) ? parsed.questExp : 0,
      questCoins: typeof parsed.questCoins === 'number' && Number.isFinite(parsed.questCoins) ? parsed.questCoins : 0,
      questBadges: Array.isArray(parsed.questBadges) ? parsed.questBadges : [],
      questMissionsDone: Array.isArray(parsed.questMissionsDone) ? parsed.questMissionsDone : [],
    });
  } catch {
    return INITIAL_PROGRESS;
  }
}

export function useProgress() {
  const [progress, setProgress] = useState<UserProgress>(() => loadProgress());

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota or private mode failures
    }
  }, [progress]);

  const setPlayerName = useCallback((name: string) => {
    const cleaned = name.trim().slice(0, 28) || 'Pelajar';
    setProgress((prev) => ({ ...prev, playerName: cleaned }));
  }, []);

  const setLastModuleId = useCallback((moduleId: string) => {
    setProgress((prev) => ({ ...prev, lastModuleId: moduleId }));
  }, []);

  const toggleModuleRead = useCallback((moduleId: string, forceRead?: boolean) => {
    setProgress((prev) => {
      const exists = prev.readModules.includes(moduleId);
      const shouldRead = forceRead !== undefined ? forceRead : !exists;
      const readModules = shouldRead
        ? exists
          ? prev.readModules
          : [...prev.readModules, moduleId]
        : prev.readModules.filter((id) => id !== moduleId);
      return recalcTotals({ ...prev, readModules, lastModuleId: moduleId });
    });
  }, []);

  const toggleVideoWatched = useCallback((videoId: string, forceWatched?: boolean) => {
    setProgress((prev) => {
      const exists = prev.watchedVideos.includes(videoId);
      const shouldWatch = forceWatched !== undefined ? forceWatched : !exists;
      const watchedVideos = shouldWatch
        ? exists
          ? prev.watchedVideos
          : [...prev.watchedVideos, videoId]
        : prev.watchedVideos.filter((id) => id !== videoId);
      return recalcTotals({ ...prev, watchedVideos });
    });
  }, []);

  const recordQuizResult = useCallback((correct: number, total: number) => {
    const score = total > 0 ? Math.round((correct / total) * 100) : 0;
    const record: QuizResultRecord = {
      dateIso: new Date().toISOString(),
      correct,
      total,
      score,
    };
    setProgress((prev) => {
      const quizBestScore = prev.quizBestScore === null ? score : Math.max(prev.quizBestScore, score);
      return recalcTotals({
        ...prev,
        quizBestScore,
        quizLastResult: record,
        quizAttempts: prev.quizAttempts + 1,
      });
    });
  }, []);

  const recordGameLevel = useCallback(
    (
      level: number,
      score: number,
      stars: number,
      reward?: { expEarned: number; coinsEarned: number; badgeId?: string }
    ) => {
      setProgress((prev) => {
        const prevStars = prev.gameLevelStars[level] ?? 0;
        const prevScore = prev.gameLevelScores[level] ?? 0;
        const nextBadges =
          reward?.badgeId && !prev.questBadges.includes(reward.badgeId)
            ? [...prev.questBadges, reward.badgeId]
            : prev.questBadges;
        const nextStars = Math.max(prevStars, stars);
        const nextGameLevelStars =
          nextStars > 0
            ? { ...prev.gameLevelStars, [level]: nextStars }
            : prev.gameLevelStars;
        return recalcTotals({
          ...prev,
          gameLevelStars: nextGameLevelStars,
          gameLevelScores: {
            ...prev.gameLevelScores,
            [level]: Math.max(prevScore, score),
          },
          questExp: prev.questExp + (reward?.expEarned ?? 0),
          questCoins: prev.questCoins + (reward?.coinsEarned ?? 0),
          questBadges: nextBadges,
        });
      });
    },
    []
  );

  const recordQuestMission = useCallback(
    (missionId: string, expEarned: number, coinsEarned: number) => {
      setProgress((prev) => {
        const alreadyDone = prev.questMissionsDone.includes(missionId);
        const questMissionsDone = alreadyDone
          ? prev.questMissionsDone
          : [...prev.questMissionsDone, missionId];
        return recalcTotals({
          ...prev,
          questExp: prev.questExp + expEarned,
          questCoins: prev.questCoins + coinsEarned,
          questMissionsDone,
        });
      });
    },
    []
  );

  const resetProgress = useCallback(() => {
    setProgress(INITIAL_PROGRESS);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  }, []);

  const stats = useMemo(() => {
    const totalModules = LEARNING_MODULES.length;
    const totalVideos = LEARNING_VIDEOS.length;
    const totalLevels = GAME_LEVELS.length;
    const maxStars = totalLevels * 3;
    const completedLevels = Object.values(progress.gameLevelStars).filter((s) => s > 0).length;

    // Weighted overall completion: 40% modules, 20% videos, 20% quiz attempted/best, 20% game levels
    const moduleRatio = progress.readModules.length / totalModules;
    const videoRatio = progress.watchedVideos.length / totalVideos;
    const quizRatio = progress.quizBestScore !== null ? Math.min(1, progress.quizBestScore / 100) : 0;
    const gameRatio = completedLevels / totalLevels;
    const overallPercent = Math.round((moduleRatio * 40 + videoRatio * 20 + quizRatio * 20 + gameRatio * 20));

    return {
      totalModules,
      readModulesCount: progress.readModules.length,
      totalVideos,
      watchedVideosCount: progress.watchedVideos.length,
      totalLevels,
      completedLevels,
      maxStars,
      overallPercent,
    };
  }, [progress]);

  return {
    progress,
    stats,
    setPlayerName,
    setLastModuleId,
    toggleModuleRead,
    toggleVideoWatched,
    recordQuizResult,
    recordGameLevel,
    recordQuestMission,
    resetProgress,
  };
}
