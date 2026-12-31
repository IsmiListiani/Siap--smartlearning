/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AppShell } from './components/AppShell';
import { DashboardView } from './components/DashboardView';
import { GameView } from './components/GameView';
import { GuideView } from './components/GuideView';
import { LoadingScreen } from './components/LoadingScreen';
import { ModulesView } from './components/ModulesView';
import { QuizView } from './components/QuizView';
import { StartPage } from './components/StartPage';
import { VideosView } from './components/VideosView';
import { useProgress } from './hooks/useProgress';
import { AppStage, PageId } from './types/app';

export default function App() {
  const [stage, setStage] = useState<AppStage>('loading');
  const [activePage, setActivePage] = useState<PageId>('beranda');
  const [selectedModuleId, setSelectedModuleId] = useState<string | null>(null);

  const {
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
  } = useProgress();

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    if (page !== 'materi') {
      setSelectedModuleId(null);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenModule = (moduleId: string) => {
    setSelectedModuleId(moduleId);
    setLastModuleId(moduleId);
    setActivePage('materi');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectModule = (moduleId: string | null) => {
    setSelectedModuleId(moduleId);
    if (moduleId) {
      setLastModuleId(moduleId);
    }
  };

  if (stage === 'loading') {
    return <LoadingScreen onComplete={() => setStage('start')} />;
  }

  if (stage === 'start') {
    return <StartPage onStart={() => setStage('app')} />;
  }

  return (
    <AppShell
      activePage={activePage}
      onNavigate={handleNavigate}
      overallPercent={stats.overallPercent}
      readModulesCount={stats.readModulesCount}
      totalModules={stats.totalModules}
      totalPoints={progress.totalPoints}
      totalStars={progress.totalStars}
    >
      {activePage === 'beranda' && (
        <DashboardView
          progress={progress}
          stats={stats}
          onNavigate={handleNavigate}
          onOpenModule={handleOpenModule}
          onUpdateName={setPlayerName}
        />
      )}

      {activePage === 'materi' && (
        <ModulesView
          selectedModuleId={selectedModuleId}
          readModules={progress.readModules}
          onSelectModule={handleSelectModule}
          onToggleRead={toggleModuleRead}
        />
      )}

      {activePage === 'video' && (
        <VideosView
          watchedVideos={progress.watchedVideos}
          onToggleWatched={toggleVideoWatched}
        />
      )}

      {activePage === 'quiz' && (
        <QuizView
          bestScore={progress.quizBestScore}
          lastResult={progress.quizLastResult}
          attempts={progress.quizAttempts}
          onFinishQuiz={recordQuizResult}
        />
      )}

      {activePage === 'game' && (
        <GameView
          playerName={progress.playerName}
          levelStars={progress.gameLevelStars}
          levelScores={progress.gameLevelScores}
          questExp={progress.questExp}
          questCoins={progress.questCoins}
          questBadges={progress.questBadges}
          questMissionsDone={progress.questMissionsDone}
          onCompleteWorld={recordGameLevel}
          onCompleteMission={recordQuestMission}
        />
      )}

      {activePage === 'petunjuk' && (
        <GuideView
          onResetProgress={resetProgress}
          totalPoints={progress.totalPoints}
          overallPercent={stats.overallPercent}
        />
      )}
    </AppShell>
  );
}
