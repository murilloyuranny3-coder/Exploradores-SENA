import {
  ArrowRight,
  CheckCircle2,
  Gamepad2,
  RefreshCw,
  RotateCw,
  Trophy,
  XCircle,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  DILEMMA_CASES,
  FINAL_QUIZ_10,
  MATCH_PAIRS_DATA,
  TRUE_FALSE_BANK,
  WHEEL_QUESTIONS,
} from '../data/curriculumData';
import { useProgress } from '../context/ProgressContext';
import { SectionId } from '../types/learning';

interface GamesArenaProps {
  onNavigate: (section: SectionId) => void;
}

type GameTab = 'ruleta' | 'vf' | 'parejas' | 'queharias' | 'desafio';

const WHEEL_SEGMENTS = [
  { label: 'Ciencia', color: '#2563EB', lab: 'ciencia' as const },
  { label: 'Investigación', color: '#059669', lab: 'investigacion' as const },
  { label: 'Tecnología', color: '#D97706', lab: 'tecnologia' as const },
  { label: 'Ciencia', color: '#1D4ED8', lab: 'ciencia' as const },
  { label: 'Investigación', color: '#047857', lab: 'investigacion' as const },
  { label: 'Tecnología', color: '#B45309', lab: 'tecnologia' as const },
];

export function GamesArena({ onNavigate }: GamesArenaProps) {
  const { progress, awardActivity, saveQuizScore } = useProgress();
  const [activeGame, setActiveGame] = useState<GameTab>('ruleta');

  /* ---------------- 1. RULETA ---------------- */
  const [wheelRotation, setWheelRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [wheelQuestionIdx, setWheelQuestionIdx] = useState<number | null>(null);
  const [wheelSelected, setWheelSelected] = useState<number | null>(null);

  const handleSpinWheel = () => {
    if (spinning) return;
    setWheelSelected(null);
    setWheelQuestionIdx(null);
    const targetSeg = Math.floor(Math.random() * WHEEL_SEGMENTS.length);
    const segAngle = 360 / WHEEL_SEGMENTS.length;
    const extraSpins = 360 * 4;
    const offsetInsideSeg = targetSeg * segAngle + segAngle / 2;
    const nextRot =
      wheelRotation + extraSpins + (360 - (wheelRotation % 360)) + (360 - offsetInsideSeg);

    setSpinning(true);
    setWheelRotation(nextRot);

    window.setTimeout(() => {
      setSpinning(false);
      const lab = WHEEL_SEGMENTS[targetSeg].lab;
      const matching = WHEEL_QUESTIONS.map((q, idx) => ({ q, idx })).filter(
        (item) => item.q.lab === lab
      );
      const chosen = matching[Math.floor(Math.random() * matching.length)];
      setWheelQuestionIdx(chosen.idx);
    }, 2200);
  };

  const handleAnswerWheel = (optIdx: number) => {
    if (wheelSelected !== null || wheelQuestionIdx === null) return;
    setWheelSelected(optIdx);
    const q = WHEEL_QUESTIONS[wheelQuestionIdx];
    if (optIdx === q.correctIndex) {
      awardActivity(`wheel_${q.id}`, 25);
    }
  };

  /* ---------------- 2. VERDADERO O FALSO ---------------- */
  const [tfIdx, setTfIdx] = useState(0);
  const [tfAnswer, setTfAnswer] = useState<boolean | null>(null);
  const [tfScore, setTfScore] = useState(0);

  const currentTf = TRUE_FALSE_BANK[tfIdx];
  const handleChooseTf = (val: boolean) => {
    if (tfAnswer !== null) return;
    setTfAnswer(val);
    if (val === currentTf.isTrue) {
      setTfScore((s) => s + 1);
      awardActivity(`tf_${currentTf.id}`, 15);
    }
  };

  /* ---------------- 3. UNE LAS PAREJAS ---------------- */
  const shuffledDefinitions = useMemo(
    () => [...MATCH_PAIRS_DATA].sort((a, b) => a.definition.localeCompare(b.definition)),
    []
  );
  const [selectedTermId, setSelectedTermId] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [pairFeedback, setPairFeedback] = useState<string | null>(null);
  const [pairAttempts, setPairAttempts] = useState(0);

  const handleMatchClick = (defId: string) => {
    if (!selectedTermId || matchedIds.includes(defId)) return;
    setPairAttempts((a) => a + 1);
    if (selectedTermId === defId) {
      const next = [...matchedIds, defId];
      setMatchedIds(next);
      setSelectedTermId(null);
      setPairFeedback('Pareja correcta.');
      if (next.length === MATCH_PAIRS_DATA.length) {
        awardActivity('game_match_pairs', 60);
      }
    } else {
      setPairFeedback('No coincide esa definición con el término seleccionado. Intenta otra.');
    }
  };

  /* ---------------- 4. ¿QUÉ HARÍAS TÚ? ---------------- */
  const [dilemmaSelections, setDilemmaSelections] = useState<Record<string, string>>({});
  const [dilemmaNotes, setDilemmaNotes] = useState<Record<string, string>>({});
  const [dilemmaChecked, setDilemmaChecked] = useState<Record<string, boolean>>({});

  /* ---------------- 5. DESAFÍO FINAL 10 PREGUNTAS ---------------- */
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const quizCorrectCount = FINAL_QUIZ_10.filter(
    (q) => quizAnswers[q.id] === q.correctIndex
  ).length;

  const handleSubmitFinalQuiz = () => {
    setQuizSubmitted(true);
    saveQuizScore(quizCorrectCount, FINAL_QUIZ_10.length);
  };

  const handleResetQuiz = () => {
    setQuizAnswers({});
    setQuizSubmitted(false);
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-10">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-indigo-600 dark:text-indigo-400">
              Sección 5 <span aria-hidden="true">·</span> Aprender jugando
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
              Juegos y Retos Interactivos
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Pon a prueba tus conocimientos de los tres laboratorios en cinco desafíos prácticos con retroalimentación inmediata y acumulación de puntos.
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 px-4 py-3 text-right dark:bg-slate-800/70">
            <p className="text-xs text-slate-500 dark:text-slate-400">Puntaje global</p>
            <p className="font-mono text-xl font-bold text-slate-900 tabular-nums dark:text-white">
              {progress.points} pts
            </p>
          </div>
        </div>

        {/* Game selector tabs */}
        <div className="mt-6 flex flex-wrap gap-2 border-t border-slate-100 pt-5 dark:border-slate-800">
          {[
            { id: 'ruleta' as GameTab, label: '1. Ruleta del conocimiento' },
            { id: 'vf' as GameTab, label: '2. ¿Verdadero o falso?' },
            { id: 'parejas' as GameTab, label: '3. Une las parejas' },
            { id: 'queharias' as GameTab, label: '4. ¿Qué harías tú?' },
            { id: 'desafio' as GameTab, label: '5. Desafío final (10 preguntas)' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveGame(tab.id)}
              className={`min-h-[42px] rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                activeGame === tab.id
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </section>

      {/* 1. RULETA DEL CONOCIMIENTO */}
      {activeGame === 'ruleta' && (
        <section className="grid grid-cols-1 items-center gap-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8 lg:grid-cols-12">
          <div className="flex flex-col items-center lg:col-span-5">
            <div className="relative flex flex-col items-center">
              <div
                aria-hidden="true"
                className="z-10 -mb-2 h-0 w-0 border-x-[10px] border-t-[16px] border-x-transparent border-t-slate-900 dark:border-t-white"
              />
              <svg
                viewBox="0 0 260 260"
                className="h-64 w-64 transition-transform duration-[2200ms]"
                style={{
                  transform: `rotate(${wheelRotation}deg)`,
                  transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                role="img"
                aria-label="Ruleta del conocimiento de Ciencia, Investigación y Tecnología"
              >
                {WHEEL_SEGMENTS.map((seg, i) => {
                  const angle = 360 / WHEEL_SEGMENTS.length;
                  const startAngle = (i * angle - 90) * (Math.PI / 180);
                  const endAngle = ((i + 1) * angle - 90) * (Math.PI / 180);
                  const x1 = 130 + 120 * Math.cos(startAngle);
                  const y1 = 130 + 120 * Math.sin(startAngle);
                  const x2 = 130 + 120 * Math.cos(endAngle);
                  const y2 = 130 + 120 * Math.sin(endAngle);
                  const textAngle = i * angle + angle / 2;
                  return (
                    <g key={i}>
                      <path
                        d={`M 130 130 L ${x1} ${y1} A 120 120 0 0 1 ${x2} ${y2} Z`}
                        fill={seg.color}
                        stroke="#FFFFFF"
                        strokeWidth="2"
                      />
                      <text
                        x="130"
                        y="46"
                        textAnchor="middle"
                        transform={`rotate(${textAngle} 130 130)`}
                        className="fill-white text-[11px] font-bold"
                      >
                        {seg.label}
                      </text>
                    </g>
                  );
                })}
                <circle
                  cx="130"
                  cy="130"
                  r="22"
                  className="fill-white stroke-slate-900 dark:fill-slate-900 dark:stroke-white"
                  strokeWidth="3"
                />
              </svg>
            </div>

            <button
              type="button"
              onClick={handleSpinWheel}
              disabled={spinning}
              className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-indigo-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              <RotateCw className={`h-4 w-4 ${spinning ? 'animate-spin' : ''}`} />
              {spinning ? 'Girando ruleta...' : 'Girar ruleta del conocimiento'}
            </button>
          </div>

          <div className="lg:col-span-7">
            {wheelQuestionIdx === null ? (
              <div className="rounded-xl bg-slate-50 p-6 text-center dark:bg-slate-800/60 sm:p-10">
                <Gamepad2 className="mx-auto h-8 w-8 text-indigo-600 dark:text-indigo-400" />
                <h2 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {spinning ? 'Seleccionando categoría...' : 'Haz girar la ruleta para comenzar'}
                </h2>
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  La ruleta elegirá aleatoriamente un reto sobre Ciencia, Investigación o Tecnología (+25 pts por acierto).
                </p>
              </div>
            ) : (
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-6 dark:border-slate-700 dark:bg-slate-800/60">
                <p className="text-xs font-semibold uppercase text-indigo-600 dark:text-indigo-400">
                  Laboratorio de {WHEEL_QUESTIONS[wheelQuestionIdx].lab}
                </p>
                <h3 className="mt-2 font-display text-lg font-bold text-slate-900 dark:text-white">
                  {WHEEL_QUESTIONS[wheelQuestionIdx].question}
                </h3>

                <div className="mt-4 space-y-2">
                  {WHEEL_QUESTIONS[wheelQuestionIdx].options.map((opt, idx) => {
                    const isPicked = wheelSelected === idx;
                    const isRight = idx === WHEEL_QUESTIONS[wheelQuestionIdx].correctIndex;
                    let cls =
                      'border-slate-200 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800';
                    if (wheelSelected !== null) {
                      if (isRight)
                        cls =
                          'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold dark:bg-emerald-950/60 dark:text-emerald-100';
                      else if (isPicked)
                        cls =
                          'border-red-400 bg-red-50 text-red-950 dark:bg-red-950/60 dark:text-red-100';
                    }
                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={wheelSelected !== null}
                        onClick={() => handleAnswerWheel(idx)}
                        className={`w-full rounded-xl border p-3.5 text-left text-sm transition-colors ${cls}`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {wheelSelected !== null && (
                  <div className="mt-4 rounded-lg bg-white p-4 text-sm text-slate-700 dark:bg-slate-900 dark:text-slate-200">
                    <p className="font-bold text-slate-900 dark:text-white">
                      {wheelSelected === WHEEL_QUESTIONS[wheelQuestionIdx].correctIndex
                        ? '¡Respuesta correcta! (+25 pts)'
                        : 'Respuesta incorrecta'}
                    </p>
                    <p className="mt-1">{WHEEL_QUESTIONS[wheelQuestionIdx].explanation}</p>
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 2. VERDADERO O FALSO */}
      {activeGame === 'vf' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              ¿Verdadero o falso?
            </h2>
            <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
              Afirmación {tfIdx + 1} de {TRUE_FALSE_BANK.length} · Aciertos sesión: {tfScore}
            </span>
          </div>

          <div className="mt-5 rounded-xl bg-slate-50 p-6 dark:bg-slate-800/70">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              Tema: Laboratorio de {currentTf.lab}
            </p>
            <p className="mt-2 font-display text-xl font-bold text-slate-900 dark:text-white">
              &ldquo;{currentTf.statement}&rdquo;
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                disabled={tfAnswer !== null}
                onClick={() => handleChooseTf(true)}
                className={`min-h-[44px] rounded-lg px-6 py-2.5 text-sm font-semibold transition-colors ${
                  tfAnswer === true
                    ? currentTf.isTrue
                      ? 'bg-emerald-600 text-white'
                      : 'bg-red-600 text-white'
                    : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                Verdadero
              </button>
              <button
                type="button"
                disabled={tfAnswer !== null}
                onClick={() => handleChooseTf(false)}
                className={`min-h-[44px] rounded-lg px-6 py-2.5 text-sm font-semibold transition-colors ${
                  tfAnswer === false
                    ? !currentTf.isTrue
                      ? 'bg-emerald-600 text-white'
                      : 'bg-red-600 text-white'
                    : 'border border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                Falso
              </button>
            </div>

            {tfAnswer !== null && (
              <div className="mt-5 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-900">
                <p
                  className={`flex items-center gap-2 text-sm font-bold ${
                    tfAnswer === currentTf.isTrue
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-red-700 dark:text-red-400'
                  }`}
                >
                  {tfAnswer === currentTf.isTrue ? (
                    <>
                      <CheckCircle2 className="h-4 w-4" /> ¡Correcto! (+15 pts)
                    </>
                  ) : (
                    <>
                      <XCircle className="h-4 w-4" /> No era esa opción
                    </>
                  )}
                </p>
                <p className="mt-1 text-sm text-slate-700 dark:text-slate-200">
                  {currentTf.explanation}
                </p>

                <button
                  type="button"
                  onClick={() => {
                    setTfAnswer(null);
                    setTfIdx((i) => (i + 1) % TRUE_FALSE_BANK.length);
                  }}
                  className="mt-4 inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
                >
                  Siguiente afirmación
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 3. UNE LAS PAREJAS */}
      {activeGame === 'parejas' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                Une las parejas: Conceptos y definiciones
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Primero haz clic en un concepto de la izquierda y luego en su definición correspondiente a la derecha.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono text-xs text-slate-600 tabular-nums dark:text-slate-400">
                Emparejados: {matchedIds.length}/{MATCH_PAIRS_DATA.length} · Intentos: {pairAttempts}
              </span>
              <button
                type="button"
                onClick={() => {
                  setMatchedIds([]);
                  setSelectedTermId(null);
                  setPairFeedback(null);
                  setPairAttempts(0);
                }}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <RefreshCw className="h-3.5 w-3.5" />
                Reiniciar
              </button>
            </div>
          </div>

          {pairFeedback && (
            <p className="mt-4 rounded-lg bg-slate-100 px-4 py-2.5 text-sm font-medium text-slate-800 dark:bg-slate-800 dark:text-slate-100">
              {pairFeedback}
              {matchedIds.length === MATCH_PAIRS_DATA.length &&
                ' ¡Completaste todas las parejas (+60 pts)!'}
            </p>
          )}

          <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-12">
            <div className="space-y-2.5 md:col-span-4">
              {MATCH_PAIRS_DATA.map((pair) => {
                const isMatched = matchedIds.includes(pair.id);
                const isSelected = selectedTermId === pair.id;
                return (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={isMatched}
                    onClick={() => setSelectedTermId(pair.id)}
                    className={`flex min-h-[52px] w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-bold transition-colors ${
                      isMatched
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-200'
                        : isSelected
                          ? 'border-indigo-600 bg-indigo-600 text-white'
                          : 'border-slate-200 bg-white text-slate-900 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span>{pair.term}</span>
                    {isMatched && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5 md:col-span-8">
              {shuffledDefinitions.map((pair) => {
                const isMatched = matchedIds.includes(pair.id);
                return (
                  <button
                    key={pair.id}
                    type="button"
                    disabled={isMatched || !selectedTermId}
                    onClick={() => handleMatchClick(pair.id)}
                    className={`w-full rounded-xl border p-3.5 text-left text-sm transition-colors ${
                      isMatched
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-100'
                        : selectedTermId
                          ? 'border-slate-300 bg-slate-50 text-slate-800 hover:border-indigo-500 hover:bg-indigo-50/40 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:border-indigo-400 dark:hover:bg-indigo-950/40'
                          : 'border-slate-200 bg-white text-slate-600 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400'
                    }`}
                  >
                    {pair.definition}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* 4. ¿QUÉ HARÍAS TÚ? */}
      {activeGame === 'queharias' && (
        <section className="space-y-6">
          {DILEMMA_CASES.map((dilemma) => {
            const chosen = dilemmaSelections[dilemma.id];
            const note = dilemmaNotes[dilemma.id] || '';
            const isChecked = dilemmaChecked[dilemma.id];
            const chosenObj = dilemma.options.find((o) => o.id === chosen);

            return (
              <div
                key={dilemma.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8"
              >
                <p className="text-xs font-semibold text-indigo-600 dark:text-indigo-400">
                  {dilemma.context}
                </p>
                <h2 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                  {dilemma.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {dilemma.scenario}
                </p>

                <div className="mt-4 space-y-2">
                  {dilemma.options.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() =>
                        setDilemmaSelections((prev) => ({ ...prev, [dilemma.id]: opt.id }))
                      }
                      className={`w-full rounded-xl border p-3.5 text-left text-sm transition-colors ${
                        chosen === opt.id
                          ? 'border-slate-900 bg-slate-900 text-white dark:border-slate-100 dark:bg-slate-100 dark:text-slate-900'
                          : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:bg-slate-800'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>

                <div className="mt-4">
                  <label
                    htmlFor={`note-${dilemma.id}`}
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300"
                  >
                    Explica brevemente tu decisión:
                  </label>
                  <textarea
                    id={`note-${dilemma.id}`}
                    rows={2}
                    value={note}
                    onChange={(e) =>
                      setDilemmaNotes((prev) => ({ ...prev, [dilemma.id]: e.target.value }))
                    }
                    placeholder="Argumenta por qué esa decisión aplica lo aprendido en los laboratorios..."
                    className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-slate-900 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-slate-400"
                  />
                </div>

                <button
                  type="button"
                  disabled={!chosen || note.trim().length < 10}
                  onClick={() => {
                    setDilemmaChecked((prev) => ({ ...prev, [dilemma.id]: true }));
                    if (chosenObj?.isRecommended) {
                      awardActivity(`dilemma_${dilemma.id}`, 30);
                    }
                  }}
                  className="mt-4 inline-flex min-h-[40px] items-center rounded-lg bg-indigo-600 px-4 py-2 text-xs font-semibold text-white hover:bg-indigo-700 disabled:opacity-50"
                >
                  Evaluar mi decisión
                </button>

                {isChecked && chosenObj && (
                  <div
                    className={`mt-4 rounded-xl border p-4 text-sm ${
                      chosenObj.isRecommended
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
                        : 'border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100'
                    }`}
                  >
                    <p className="font-bold">
                      {chosenObj.isRecommended ? 'Decisión acertada (+30 pts)' : 'Reflexión sugerida'}
                    </p>
                    <p className="mt-1">{chosenObj.feedback}</p>
                  </div>
                )}
              </div>
            );
          })}
        </section>
      )}

      {/* 5. DESAFÍO FINAL DE 10 PREGUNTAS */}
      {activeGame === 'desafio' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 pb-5 dark:border-slate-800">
            <div>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Desafío final: Cuestionario de 10 preguntas
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                Combina conceptos de Ciencia, Investigación y Tecnología. Al finalizar verás tu puntaje y retroalimentación completa.
              </p>
            </div>
            <span className="font-mono text-xs font-semibold text-slate-700 tabular-nums dark:text-slate-300">
              Respondidas: {Object.keys(quizAnswers).length}/10
            </span>
          </div>

          {quizSubmitted && (
            <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-6 dark:border-emerald-800 dark:bg-emerald-950/40">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-600 text-white">
                    <Trophy className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="font-display text-2xl font-bold text-emerald-950 tabular-nums dark:text-emerald-100">
                      Puntaje: {quizCorrectCount} / 10 ({quizCorrectCount * 10}%)
                    </p>
                    <p className="text-sm text-emerald-900 dark:text-emerald-200">
                      {quizCorrectCount >= 8
                        ? 'Dominio sobresaliente de los tres laboratorios SENA.'
                        : quizCorrectCount >= 6
                          ? 'Buen resultado. Revisa las explicaciones debajo para reforzar tus conocimientos.'
                          : 'Sigue explorando los laboratorios y vuelve a intentarlo para mejorar tu puntaje.'}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleResetQuiz}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-white px-4 py-2 text-xs font-semibold text-slate-900 shadow-xs hover:bg-slate-100 dark:bg-slate-800 dark:text-white dark:hover:bg-slate-700"
                >
                  <RefreshCw className="h-3.5 w-3.5" />
                  Volver a presentar
                </button>
              </div>
            </div>
          )}

          <div className="mt-6 space-y-6">
            {FINAL_QUIZ_10.map((q) => {
              const userAns = quizAnswers[q.id];
              return (
                <div
                  key={q.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/60"
                >
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Laboratorio de {q.lab}
                  </p>
                  <h3 className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                    {q.question}
                  </h3>

                  <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {q.options.map((opt, idx) => {
                      const isPicked = userAns === idx;
                      const isRight = idx === q.correctIndex;
                      let cls =
                        'border-slate-200 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-800';
                      if (!quizSubmitted && isPicked) {
                        cls =
                          'border-slate-900 bg-slate-900 text-white font-semibold dark:border-slate-100 dark:bg-slate-100 dark:text-slate-900';
                      } else if (quizSubmitted) {
                        if (isRight)
                          cls =
                            'border-emerald-500 bg-emerald-50 text-emerald-950 font-semibold dark:bg-emerald-950/60 dark:text-emerald-100';
                        else if (isPicked)
                          cls =
                            'border-red-400 bg-red-50 text-red-950 dark:bg-red-950/60 dark:text-red-100';
                      }
                      return (
                        <button
                          key={opt}
                          type="button"
                          disabled={quizSubmitted}
                          onClick={() =>
                            setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }))
                          }
                          className={`rounded-xl border p-3 text-left text-sm transition-colors ${cls}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {quizSubmitted && (
                    <p className="mt-3 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                      <strong className="font-semibold text-slate-900 dark:text-white">
                        Retroalimentación:
                      </strong>{' '}
                      {q.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>

          {!quizSubmitted && (
            <div className="mt-6">
              <button
                type="button"
                disabled={Object.keys(quizAnswers).length < FINAL_QUIZ_10.length}
                onClick={handleSubmitFinalQuiz}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-slate-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-50 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
              >
                Finalizar cuestionario y ver resultados
              </button>
            </div>
          )}
        </section>
      )}

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            onNavigate('mision');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
        >
          Ir al Gran Reto Final: Misión Conocimiento
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
