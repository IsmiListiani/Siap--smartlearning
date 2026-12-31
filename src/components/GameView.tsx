import { useState } from 'react';
import { QUEST_WORLDS, QuestWorld } from '../data/quest';
import { questAudio, useQuestSound } from '../utils/questAudio';
import { BattleOutcome, QuestBattle } from './quest/QuestBattle';
import { QuestBriefing } from './quest/QuestBriefing';
import { QuestMiniMissions } from './quest/QuestMiniMissions';
import { QuestPortalIntro } from './quest/QuestPortalIntro';
import { QuestResult } from './quest/QuestResult';
import { MiniMissionId, QuestWorldMap } from './quest/QuestWorldMap';

interface GameViewProps {
  playerName: string;
  levelStars: Record<number, number>;
  levelScores: Record<number, number>;
  questExp: number;
  questCoins: number;
  questBadges: string[];
  questMissionsDone: string[];
  onCompleteWorld: (
    worldNumber: number,
    score: number,
    stars: number,
    reward?: { expEarned: number; coinsEarned: number; badgeId?: string }
  ) => void;
  onCompleteMission: (missionId: string, expEarned: number, coinsEarned: number) => void;
}

type QuestScreen = 'intro' | 'map' | 'briefing' | 'battle' | 'result' | 'mission';

export function GameView({
  playerName,
  levelStars,
  levelScores,
  questExp,
  questCoins,
  questBadges,
  questMissionsDone,
  onCompleteWorld,
  onCompleteMission,
}: GameViewProps) {
  const [screen, setScreen] = useState<QuestScreen>('intro');
  const [activeWorld, setActiveWorld] = useState<QuestWorld | null>(null);
  const [activeMission, setActiveMission] = useState<MiniMissionId | null>(null);
  const [lastOutcome, setLastOutcome] = useState<BattleOutcome | null>(null);
  const [newlyUnlockedBadge, setNewlyUnlockedBadge] = useState(false);
  const { muted, toggleMute: handleToggleMute } = useQuestSound();

  const playerLevel = Math.floor(questExp / 250) + 1;

  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleEnterQuest = () => {
    questAudio.play('portal');
    setScreen('map');
    scrollTop();
  };

  const handleSelectWorld = (world: QuestWorld) => {
    questAudio.play('click');
    setActiveWorld(world);
    setScreen('briefing');
    scrollTop();
  };

  const handleStartBattle = () => {
    questAudio.play('attack');
    setScreen('battle');
    scrollTop();
  };

  const handleBattleFinish = (outcome: BattleOutcome) => {
    if (!activeWorld) return;
    setLastOutcome(outcome);

    if (outcome.victory) {
      const hadBadge = questBadges.includes(activeWorld.badge.id);
      setNewlyUnlockedBadge(!hadBadge);
      if (!hadBadge) {
        window.setTimeout(() => questAudio.play('badge'), 420);
      }
      onCompleteWorld(activeWorld.world, outcome.score, outcome.stars, {
        expEarned: outcome.expEarned,
        coinsEarned: outcome.coinsEarned,
        badgeId: activeWorld.badge.id,
      });
    } else {
      setNewlyUnlockedBadge(false);
      // Still award participation EXP/coins without unlocking next world or badge
      onCompleteWorld(activeWorld.world, outcome.score, 0, {
        expEarned: outcome.expEarned,
        coinsEarned: outcome.coinsEarned,
      });
    }

    setScreen('result');
    scrollTop();
  };

  const handleSelectMission = (missionId: MiniMissionId) => {
    questAudio.play('click');
    setActiveMission(missionId);
    setScreen('mission');
    scrollTop();
  };

  const nextWorld = activeWorld
    ? QUEST_WORLDS.find((w) => w.world === activeWorld.world + 1) ?? null
    : null;

  if (screen === 'intro') {
    return (
      <QuestPortalIntro
        playerName={playerName}
        playerLevel={playerLevel}
        muted={muted}
        onToggleMute={handleToggleMute}
        onEnterQuest={handleEnterQuest}
      />
    );
  }

  if (screen === 'briefing' && activeWorld) {
    return (
      <QuestBriefing
        world={activeWorld}
        onBack={() => {
          setScreen('map');
          scrollTop();
        }}
        onStartBattle={handleStartBattle}
      />
    );
  }

  if (screen === 'battle' && activeWorld) {
    return (
      <QuestBattle
        world={activeWorld}
        playerName={playerName}
        playerLevel={playerLevel}
        muted={muted}
        onToggleMute={handleToggleMute}
        onExit={() => {
          setScreen('map');
          scrollTop();
        }}
        onFinish={handleBattleFinish}
      />
    );
  }

  if (screen === 'result' && activeWorld && lastOutcome) {
    return (
      <QuestResult
        world={activeWorld}
        nextWorld={nextWorld}
        playerName={playerName}
        outcome={lastOutcome}
        newlyUnlockedBadge={newlyUnlockedBadge}
        onRetry={() => {
          questAudio.play('attack');
          setScreen('battle');
          scrollTop();
        }}
        onNextWorld={() => {
          if (nextWorld) {
            questAudio.play('portal');
            setActiveWorld(nextWorld);
            setScreen('briefing');
            scrollTop();
          }
        }}
        onBackToMap={() => {
          setScreen('map');
          scrollTop();
        }}
      />
    );
  }

  if (screen === 'mission' && activeMission) {
    return (
      <QuestMiniMissions
        missionId={activeMission}
        onBack={() => {
          setScreen('map');
          scrollTop();
        }}
        onComplete={onCompleteMission}
      />
    );
  }

  return (
    <QuestWorldMap
      playerName={playerName}
      questExp={questExp}
      questCoins={questCoins}
      questBadges={questBadges}
      questMissionsDone={questMissionsDone}
      levelStars={levelStars}
      levelScores={levelScores}
      muted={muted}
      onToggleMute={handleToggleMute}
      onSelectWorld={handleSelectWorld}
      onSelectMission={handleSelectMission}
      onReplayIntro={() => {
        questAudio.play('portal');
        setScreen('intro');
        scrollTop();
      }}
    />
  );
}
