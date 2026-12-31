import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Coins,
  Compass,
  Layers,
  PiggyBank,
  RotateCcw,
  Trophy,
  Volume2,
  VolumeX,
  XCircle,
  Zap,
} from 'lucide-react';
import {
  DECISION_MISSION_ITEMS,
  FINANCIAL_SCENARIOS,
  KNOWLEDGE_CHALLENGE_ITEMS,
  MEMORY_MATCH_PAIRS,
} from '../../data/quest';
import { questAudio, useQuestSound } from '../../utils/questAudio';
import { MiniMissionId } from './QuestWorldMap';
import { SparkleBurst } from './SparkleBurst';

interface QuestMiniMissionsProps {
  missionId: MiniMissionId;
  onBack: () => void;
  onComplete: (missionId: string, expEarned: number, coinsEarned: number) => void;
}

function shuffle<T>(items: T[]): T[] {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function QuestMiniMissions({
  missionId,
  onBack,
  onComplete,
}: QuestMiniMissionsProps) {
  if (missionId === 'knowledge') {
    return <KnowledgeMission onBack={onBack} onComplete={onComplete} />;
  }
  if (missionId === 'decision') {
    return <DecisionMission onBack={onBack} onComplete={onComplete} />;
  }
  if (missionId === 'memory') {
    return <MemoryMission onBack={onBack} onComplete={onComplete} />;
  }
  return <FinancialMission onBack={onBack} onComplete={onComplete} />;
}

function MissionHeader({
  title,
  tag,
  onBack,
}: {
  title: string;
  tag: string;
  onBack: () => void;
}) {
  const { muted, toggleMute } = useQuestSound();
  return (
    <div className="flex flex-wrap items-center justify-between gap-3">
      <button
        type="button"
        onClick={onBack}
        className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[#475569] hover:text-[#0F2557] cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali ke Peta</span>
      </button>
      <div className="flex items-center gap-3">
        <div className="text-right">
          <p className="text-[11px] font-semibold text-[#6D28D9]">{tag}</p>
          <p className="font-display text-sm font-bold text-[#0F2557]">{title}</p>
        </div>
        <button
          type="button"
          onClick={toggleMute}
          className="min-h-[40px] min-w-[40px] rounded-xl bg-white border border-[#E2E8F0] hover:bg-[#E0ECFF] flex items-center justify-center cursor-pointer shrink-0"
          aria-label={muted ? 'Aktifkan suara game' : 'Matikan suara game'}
        >
          {muted ? (
            <VolumeX className="w-4 h-4 text-slate-400" />
          ) : (
            <Volume2 className="w-4 h-4 text-[#2563EB]" />
          )}
        </button>
      </div>
    </div>
  );
}

function MissionDoneCard({
  title,
  subtitle,
  exp,
  coins,
  onRetry,
  onBack,
}: {
  title: string;
  subtitle: string;
  exp: number;
  coins: number;
  onRetry: () => void;
  onBack: () => void;
}) {
  return (
    <div className="rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-10 text-center space-y-5 animate-siap-fade-up">
      <div className="mx-auto w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-violet-600 text-white flex items-center justify-center animate-siap-pop">
        <Trophy className="w-8 h-8" />
      </div>
      <div>
        <h2 className="font-display text-fluid-title font-extrabold text-[#0F2557]">
          {title}
        </h2>
        <p className="mt-1.5 text-sm text-[#475569] max-w-md mx-auto">{subtitle}</p>
      </div>
      <div className="grid grid-cols-2 gap-3 max-w-sm mx-auto rounded-2xl bg-[#F4F7FC] border border-[#E2E8F0] p-4">
        <div>
          <p className="text-xs text-[#64748B]">Hadiah EXP</p>
          <p className="font-mono text-xl font-bold text-[#6D28D9] tabular-nums">+{exp}</p>
        </div>
        <div>
          <p className="text-xs text-[#64748B]">Hadiah Koin</p>
          <p className="font-mono text-xl font-bold text-amber-600 tabular-nums inline-flex items-center justify-center gap-1">
            <Coins className="w-4 h-4" />+{coins}
          </p>
        </div>
      </div>
      <div className="flex flex-col sm:flex-row justify-center gap-3">
        <button
          type="button"
          onClick={onRetry}
          className="min-h-[48px] px-5 py-3 rounded-2xl bg-[#F4F7FC] border border-[#E2E8F0] hover:bg-[#E0ECFF] text-[#0F2557] text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Main Ulang</span>
        </button>
        <button
          type="button"
          onClick={onBack}
          className="min-h-[48px] px-6 py-3 rounded-2xl bg-[#0F2557] hover:bg-[#163370] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
        >
          <span>Kembali ke Peta</span>
        </button>
      </div>
    </div>
  );
}

/* ---------------- A. Knowledge Challenge ---------------- */
function KnowledgeMission({
  onBack,
  onComplete,
}: {
  onBack: () => void;
  onComplete: (missionId: string, exp: number, coins: number) => void;
}) {
  const [seed, setSeed] = useState(0);
  const items = useMemo(() => shuffle(KNOWLEDGE_CHALLENGE_ITEMS), [seed]);
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [showExp, setShowExp] = useState(false);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  const current = items[idx];

  useEffect(() => {
    if (picked === null) {
      setShowExp(false);
      return;
    }
    const t = window.setTimeout(() => setShowExp(true), 300);
    return () => window.clearTimeout(t);
  }, [picked, idx]);

  const handlePick = (optIdx: number) => {
    if (picked !== null) return;
    setPicked(optIdx);
    if (optIdx === current.correctIndex) {
      setScore((s) => s + 1);
      questAudio.play('correct');
    } else {
      questAudio.play('wrong');
    }
  };

  const handleNext = () => {
    if (idx + 1 < items.length) {
      setIdx((i) => i + 1);
      setPicked(null);
      setShowExp(false);
    } else {
      const exp = 40 + score * 16;
      const coins = 20 + score * 12;
      questAudio.play('victory');
      onComplete('knowledge', exp, coins);
      setDone(true);
    }
  };

  const restart = () => {
    setIdx(0);
    setPicked(null);
    setShowExp(false);
    setScore(0);
    setDone(false);
    setSeed((s) => s + 1);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5 animate-siap-fade-up">
      <MissionHeader title="Knowledge Challenge" tag="Misi A · Kuis Kilat" onBack={onBack} />
      {done ? (
        <MissionDoneCard
          title="Knowledge Challenge Selesai!"
          subtitle={`Kamu menjawab benar ${score} dari ${items.length} pertanyaan kilat!`}
          exp={40 + score * 16}
          coins={20 + score * 12}
          onRetry={restart}
          onBack={onBack}
        />
      ) : (
        <div className="rounded-3xl bg-white border border-[#E2E8F0] p-5 sm:p-7 space-y-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#64748B]">
            <span className="inline-flex items-center gap-1.5 text-[#0284C7]">
              <Zap className="w-4 h-4" />
              Soal {idx + 1}/{items.length}
            </span>
            <span className="font-mono tabular-nums">Benar: {score}</span>
          </div>
          <h2 className="font-display text-fluid-section font-bold text-[#0F2557]">
            {current.question}
          </h2>
          <div className="space-y-2.5">
            {current.options.map((opt, i) => {
              const right = i === current.correctIndex;
              const hitCorrect = picked !== null && right && picked === current.correctIndex;
              const hitWrong = picked !== null && i === picked && !right;
              let cls = 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F2557] hover:border-[#2563EB]';
              if (picked !== null) {
                if (right) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                else if (i === picked) cls = 'bg-rose-50 border-rose-400 text-rose-950';
                else cls = 'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8]';
              }
              return (
                <button
                  key={i}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => handlePick(i)}
                  className={`relative w-full min-h-[50px] text-left rounded-2xl border p-3.5 text-sm font-medium flex items-center justify-between gap-3 cursor-pointer ${cls} ${
                    hitCorrect ? 'animate-quest-energy-glow' : ''
                  } ${hitWrong ? 'animate-quest-shake' : ''}`}
                >
                  {hitCorrect && <SparkleBurst />}
                  <span>{opt}</span>
                  {picked !== null && right && <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />}
                  {picked !== null && i === picked && !right && <XCircle className="w-5 h-5 text-rose-600 shrink-0" />}
                </button>
              );
            })}
          </div>
          {picked !== null && showExp && (
            <div className="space-y-3 animate-siap-fade-up">
              <p className="text-sm text-[#334155] bg-[#F4F7FC] border border-[#E2E8F0] rounded-2xl p-4">
                {current.explanation}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-2xl bg-[#0F2557] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{idx + 1 < items.length ? 'Lanjut' : 'Ambil Hadiah'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ---------------- B. Decision Mission ---------------- */
function DecisionMission({
  onBack,
  onComplete,
}: {
  onBack: () => void;
  onComplete: (missionId: string, exp: number, coins: number) => void;
}) {
  const [idx, setIdx] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [showExp, setShowExp] = useState(false);
  const [rightCount, setRightCount] = useState(0);
  const [done, setDone] = useState(false);
  const current = DECISION_MISSION_ITEMS[idx];

  useEffect(() => {
    if (picked === null) {
      setShowExp(false);
      return;
    }
    const t = window.setTimeout(() => setShowExp(true), 300);
    return () => window.clearTimeout(t);
  }, [picked, idx]);

  const handlePick = (i: number) => {
    if (picked !== null) return;
    setPicked(i);
    if (i === current.correctIndex) {
      setRightCount((c) => c + 1);
      questAudio.play('correct');
    } else {
      questAudio.play('wrong');
    }
  };

  const handleNext = () => {
    if (idx + 1 < DECISION_MISSION_ITEMS.length) {
      setIdx((p) => p + 1);
      setPicked(null);
      setShowExp(false);
    } else {
      questAudio.play('victory');
      onComplete('decision', 30 + rightCount * 15, 30 + rightCount * 10);
      setDone(true);
    }
  };

  return (
    <div className="max-w-3xl mx-auto space-y-5 animate-siap-fade-up">
      <MissionHeader title="Decision Mission" tag="Misi B · Dilema Harian" onBack={onBack} />
      {done ? (
        <MissionDoneCard
          title="Decision Mission Selesai!"
          subtitle={`Kamu membuat ${rightCount} dari ${DECISION_MISSION_ITEMS.length} keputusan paling bijak!`}
          exp={30 + rightCount * 15}
          coins={30 + rightCount * 10}
          onRetry={() => {
            setIdx(0);
            setPicked(null);
            setShowExp(false);
            setRightCount(0);
            setDone(false);
          }}
          onBack={onBack}
        />
      ) : (
        <div className="rounded-3xl bg-white border border-[#E2E8F0] p-5 sm:p-7 space-y-5">
          <div className="flex items-center justify-between text-xs font-semibold text-[#6D28D9]">
            <span className="inline-flex items-center gap-1.5">
              <Compass className="w-4 h-4" />
              {current.tag}
            </span>
            <span className="font-mono text-[#64748B]">
              Situasi {idx + 1}/{DECISION_MISSION_ITEMS.length}
            </span>
          </div>
          <p className="text-sm sm:text-base font-medium text-[#0F2557] leading-relaxed bg-[#F4F7FC] p-4 rounded-2xl border border-[#E2E8F0]">
            {current.scenario}
          </p>
          <div className="space-y-2.5">
            {current.options.map((opt, i) => {
              const isRight = i === current.correctIndex;
              const hitCorrect = picked !== null && isRight && picked === current.correctIndex;
              const hitWrong = picked !== null && i === picked && !isRight;
              let cls = 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F2557] hover:border-[#6D28D9]';
              if (picked !== null) {
                if (isRight) cls = 'bg-emerald-50 border-emerald-500 text-emerald-950';
                else if (i === picked) cls = 'bg-rose-50 border-rose-400 text-rose-950';
                else cls = 'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8]';
              }
              return (
                <button
                  key={i}
                  type="button"
                  disabled={picked !== null}
                  onClick={() => handlePick(i)}
                  className={`relative w-full min-h-[52px] text-left rounded-2xl border p-3.5 text-sm leading-relaxed cursor-pointer ${cls} ${
                    hitCorrect ? 'animate-quest-energy-glow' : ''
                  } ${hitWrong ? 'animate-quest-shake' : ''}`}
                >
                  {hitCorrect && <SparkleBurst />}
                  {opt}
                </button>
              );
            })}
          </div>
          {picked !== null && showExp && (
            <div className="space-y-3 animate-siap-fade-up">
              <p
                className={`text-sm rounded-2xl p-4 border ${
                  picked === current.correctIndex
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-amber-50 border-amber-200 text-amber-950'
                }`}
              >
                {picked === current.correctIndex ? current.feedbackGood : current.feedbackBad}
              </p>
              <button
                type="button"
                onClick={handleNext}
                className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-2xl bg-[#0F2557] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>{idx + 1 < DECISION_MISSION_ITEMS.length ? 'Situasi Berikutnya' : 'Ambil Hadiah'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ---------------- C. Memory Challenge (Term Matching) ---------------- */
function MemoryMission({
  onBack,
  onComplete,
}: {
  onBack: () => void;
  onComplete: (missionId: string, exp: number, coins: number) => void;
}) {
  const [seed, setSeed] = useState(0);
  const terms = useMemo(() => shuffle(MEMORY_MATCH_PAIRS), [seed]);
  const defs = useMemo(() => shuffle(MEMORY_MATCH_PAIRS), [seed]);
  const [selectedTermId, setSelectedTermId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongDefId, setWrongDefId] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [done, setDone] = useState(false);

  const handleSelectDef = (defId: string) => {
    if (!selectedTermId || matchedIds.includes(defId)) return;
    if (selectedTermId === defId) {
      questAudio.play('correct');
      const nextMatched = [...matchedIds, defId];
      setMatchedIds(nextMatched);
      setSelectedTermId(null);
      if (nextMatched.length === MEMORY_MATCH_PAIRS.length) {
        const exp = Math.max(60, 110 - mistakes * 10);
        const coins = Math.max(40, 80 - mistakes * 8);
        questAudio.play('victory');
        onComplete('memory', exp, coins);
        setDone(true);
      }
    } else {
      questAudio.play('wrong');
      setMistakes((m) => m + 1);
      setWrongDefId(defId);
      window.setTimeout(() => setWrongDefId(null), 550);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5 animate-siap-fade-up">
      <MissionHeader title="Memory Challenge" tag="Misi C · Pasangkan Istilah" onBack={onBack} />
      {done ? (
        <MissionDoneCard
          title="Semua Pasangan Cocok!"
          subtitle={`Kamu mencocokkan seluruh 6 istilah SIAP! dengan ${mistakes} kali salah pilih.`}
          exp={Math.max(60, 110 - mistakes * 10)}
          coins={Math.max(40, 80 - mistakes * 8)}
          onRetry={() => {
            setMatchedIds([]);
            setSelectedTermId(null);
            setMistakes(0);
            setDone(false);
            setSeed((s) => s + 1);
          }}
          onBack={onBack}
        />
      ) : (
        <div className="rounded-3xl bg-white border border-[#E2E8F0] p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#475569]">
            <span className="font-semibold text-[#0F766E] inline-flex items-center gap-1.5">
              <Layers className="w-4 h-4" />
              Pilih satu istilah di kiri, lalu klik pengertiannya di kanan.
            </span>
            <span className="font-mono font-semibold tabular-nums">
              Cocok: {matchedIds.length}/{MEMORY_MATCH_PAIRS.length}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
            <div className="md:col-span-4 space-y-2.5">
              {terms.map((t) => {
                const matched = matchedIds.includes(t.id);
                const selected = selectedTermId === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    disabled={matched}
                    onClick={() => {
                      questAudio.play('click');
                      setSelectedTermId(t.id);
                    }}
                    className={`w-full min-h-[48px] rounded-2xl border px-4 py-3 text-left font-display font-bold text-sm transition-all cursor-pointer ${
                      matched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-700 cursor-default'
                        : selected
                        ? 'bg-[#0F2557] border-[#0F2557] text-white'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F2557] hover:border-[#0D9488]'
                    }`}
                  >
                    <span className="flex items-center justify-between gap-2">
                      <span>{t.term}</span>
                      {matched && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="md:col-span-8 space-y-2.5">
              {defs.map((d) => {
                const matched = matchedIds.includes(d.id);
                const wrong = wrongDefId === d.id;
                return (
                  <button
                    key={d.id}
                    type="button"
                    disabled={matched || !selectedTermId}
                    onClick={() => handleSelectDef(d.id)}
                    className={`w-full min-h-[48px] rounded-2xl border px-4 py-3 text-left text-xs sm:text-sm leading-relaxed transition-all ${
                      matched
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800 cursor-default'
                        : wrong
                        ? 'bg-rose-50 border-rose-400 text-rose-900 animate-quest-shake'
                        : selectedTermId
                        ? 'bg-white border-[#CBD5E1] text-[#1E293B] hover:border-[#0D9488] hover:bg-teal-50/50 cursor-pointer'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#64748B] cursor-not-allowed'
                    }`}
                  >
                    {d.definition}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ---------------- D. Financial Challenge (Budget Allocator) ---------------- */
function FinancialMission({
  onBack,
  onComplete,
}: {
  onBack: () => void;
  onComplete: (missionId: string, exp: number, coins: number) => void;
}) {
  const [scenarioIdx, setScenarioIdx] = useState(0);
  const [needs, setNeeds] = useState(50);
  const [savings, setSavings] = useState(20);
  const [wants, setWants] = useState(20);
  const [emergency, setEmergency] = useState(10);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);
  const [totalPassed, setTotalPassed] = useState(0);
  const [done, setDone] = useState(false);

  const scenario = FINANCIAL_SCENARIOS[scenarioIdx];
  const totalPct = needs + savings + wants + emergency;

  const evaluate = () => {
    if (totalPct !== 100) {
      questAudio.play('wrong');
      setFeedback({
        ok: false,
        text: `Total alokasi saat ini ${totalPct}%. Pastikan jumlah seluruh pos tepat 100%!`,
      });
      return;
    }
    const { targets } = scenario;
    const issues: string[] = [];
    if (needs < targets.needsMin) issues.push(`Kebutuhan pokok minimal ${targets.needsMin}%`);
    if (savings < targets.savingsMin) issues.push(`Tabungan minimal ${targets.savingsMin}%`);
    if (wants > targets.wantsMax) issues.push(`Keinginan maksimal ${targets.wantsMax}%`);
    if (emergency < targets.emergencyMin) issues.push(`Dana darurat minimal ${targets.emergencyMin}%`);

    if (issues.length === 0) {
      questAudio.play('correct');
      setTotalPassed((p) => p + 1);
      setFeedback({
        ok: true,
        text: `Anggaranmu sangat bijak dan seimbang! ${scenario.tip}`,
      });
    } else {
      questAudio.play('wrong');
      setFeedback({
        ok: false,
        text: `Belum seimbang: ${issues.join(', ')}. Coba sesuaikan kembali!`,
      });
    }
  };

  const nextScenario = () => {
    if (scenarioIdx + 1 < FINANCIAL_SCENARIOS.length) {
      setScenarioIdx((i) => i + 1);
      setNeeds(40);
      setSavings(25);
      setWants(25);
      setEmergency(10);
      setFeedback(null);
    } else {
      questAudio.play('victory');
      onComplete('financial', 110, 100);
      setDone(true);
    }
  };

  const sliders = [
    { label: 'Kebutuhan Pokok', value: needs, set: setNeeds, color: '#2563EB' },
    { label: 'Tabungan Masa Depan', value: savings, set: setSavings, color: '#059669' },
    { label: 'Keinginan & Hiburan', value: wants, set: setWants, color: '#F59E0B' },
    { label: 'Dana Darurat', value: emergency, set: setEmergency, color: '#6D28D9' },
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-5 animate-siap-fade-up">
      <MissionHeader title="Financial Challenge" tag="Misi D · Simulasi Anggaran" onBack={onBack} />
      {done ? (
        <MissionDoneCard
          title="Financial Challenge Selesai!"
          subtitle={`Kamu berhasil menyusun ${totalPassed} dari ${FINANCIAL_SCENARIOS.length} rencana anggaran cerdas!`}
          exp={110}
          coins={100}
          onRetry={() => {
            setScenarioIdx(0);
            setNeeds(50);
            setSavings(20);
            setWants(20);
            setEmergency(10);
            setFeedback(null);
            setTotalPassed(0);
            setDone(false);
          }}
          onBack={onBack}
        />
      ) : (
        <div className="rounded-3xl bg-white border border-[#E2E8F0] p-5 sm:p-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-semibold text-amber-700 inline-flex items-center gap-1.5">
              <PiggyBank className="w-4 h-4" />
              Skenario {scenarioIdx + 1}/{FINANCIAL_SCENARIOS.length}
            </span>
            <span className="font-mono text-sm font-bold text-[#0F2557] tabular-nums">
              Total Dana: Rp{scenario.allowance.toLocaleString('id-ID')}
            </span>
          </div>

          <div>
            <h2 className="font-display text-lg font-extrabold text-[#0F2557]">
              {scenario.title}
            </h2>
            <p className="mt-1 text-sm text-[#475569] leading-relaxed">{scenario.story}</p>
          </div>

          {/* Stacked allocation preview */}
          <div className="space-y-2">
            <div className="h-4 w-full rounded-full overflow-hidden flex bg-[#E2E8F0]">
              {sliders.map((s) => (
                <div
                  key={s.label}
                  className="h-full transition-all duration-200"
                  style={{
                    width: `${Math.min(100, s.value)}%`,
                    backgroundColor: s.color,
                  }}
                />
              ))}
            </div>
            <p
              className={`font-mono text-xs font-semibold text-right tabular-nums ${
                totalPct === 100 ? 'text-emerald-700' : 'text-rose-600'
              }`}
            >
              Total Alokasi: {totalPct}% (Target: 100%)
            </p>
          </div>

          {/* Controls */}
          <div className="space-y-4">
            {sliders.map((s) => {
              const rupiah = Math.round((scenario.allowance * s.value) / 100);
              return (
                <div key={s.label} className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-xs sm:text-sm font-semibold text-[#0F2557]">
                    <span className="inline-flex items-center gap-2">
                      <span
                        className="w-2.5 h-2.5 rounded-full shrink-0"
                        style={{ backgroundColor: s.color }}
                      />
                      {s.label}
                    </span>
                    <span className="font-mono tabular-nums">
                      {s.value}% · Rp{rupiah.toLocaleString('id-ID')}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={80}
                    step={5}
                    value={s.value}
                    onChange={(e) => {
                      s.set(Number(e.target.value));
                      setFeedback(null);
                    }}
                    className="w-full accent-[#2563EB] cursor-pointer"
                  />
                </div>
              );
            })}
          </div>

          {feedback && (
            <div
              className={`rounded-2xl p-4 border text-sm ${
                feedback.ok
                  ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                  : 'bg-amber-50 border-amber-200 text-amber-950'
              }`}
            >
              {feedback.text}
            </div>
          )}

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            {!feedback?.ok ? (
              <button
                type="button"
                onClick={evaluate}
                className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-2xl bg-[#0F2557] hover:bg-[#163370] text-white font-display font-bold text-sm cursor-pointer"
              >
                Periksa Anggaran
              </button>
            ) : (
              <button
                type="button"
                onClick={nextScenario}
                className="w-full sm:w-auto min-h-[48px] px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-cyan-600 text-white font-display font-bold text-sm inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>
                  {scenarioIdx + 1 < FINANCIAL_SCENARIOS.length
                    ? 'Skenario Berikutnya'
                    : 'Ambil Hadiah'}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
