import { Award, CheckCircle2, Download, MessageSquare, RotateCcw, X } from 'lucide-react';
import { BADGES_CATALOG, LEVELS } from '../data/curriculumData';
import { useProgress } from '../context/ProgressContext';
import { SectionId } from '../types/learning';

interface ProgressPanelProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (section: SectionId) => void;
}

export function ProgressPanel({ open, onClose, onNavigate }: ProgressPanelProps) {
  const { currentApprentice, progress, currentLevel, nextLevel, resetProgress } = useProgress();

  if (!open) return null;

  const progressPct = nextLevel
    ? Math.min(
        100,
        Math.round(
          ((progress.points - currentLevel.minPoints) /
            (nextLevel.minPoints - currentLevel.minPoints)) *
            100
        )
      )
    : 100;

  const handleExportEvidence = () => {
    if (!currentApprentice) return;
    const blob = new Blob([JSON.stringify(currentApprentice, null, 2)], {
      type: 'application/json',
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `evidencia_${currentApprentice.fullName.replace(/\s+/g, '_').toLowerCase()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const checklist = [
    {
      label: 'Laboratorio 1: Conviértete en científico',
      done: progress.lab1Completed,
      section: 'ciencia' as SectionId,
    },
    {
      label: 'Laboratorio 2: Detectives de la información',
      done: progress.lab2Completed,
      section: 'investigacion' as SectionId,
    },
    {
      label: 'Laboratorio 3: Inventa una solución tecnológica',
      done: Boolean(progress.lab3Invention),
      section: 'tecnologia' as SectionId,
    },
    {
      label: 'Sección 4: Caso organizacional integrado',
      done: progress.integrationCompleted,
      section: 'integracion' as SectionId,
    },
    {
      label: 'Sección 5: Desafío final (10 preguntas)',
      done: progress.quizBestScore !== null,
      section: 'juegos' as SectionId,
    },
    {
      label: 'Sección 6: Misión Conocimiento (3 etapas)',
      done: progress.mission.stage3Completed,
      section: 'mision' as SectionId,
    },
  ];

  const completedCount = checklist.filter((c) => c.done).length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-end bg-slate-900/40 backdrop-blur-xs dark:bg-black/60"
      role="dialog"
      aria-modal="true"
      aria-labelledby="progress-dialog-title"
    >
      <div className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl dark:border-l dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4 dark:border-slate-800">
          <div>
            <h2
              id="progress-dialog-title"
              className="font-display text-lg font-bold text-slate-900 dark:text-white"
            >
              Mi Ruta de Aprendizaje
            </h2>
            {currentApprentice && (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {currentApprentice.fullName} · Ficha {currentApprentice.ficha}
              </p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar panel de progreso"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-6">
          {/* Instructor Review Feedback Card */}
          {currentApprentice && (
            <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 dark:border-blue-900/70 dark:bg-blue-950/30">
              <div className="flex items-center gap-2 text-xs font-semibold text-blue-700 dark:text-blue-400">
                <MessageSquare className="h-4 w-4" />
                <span>
                  Revisión del Instructor:{' '}
                  {currentApprentice.instructorReview.status === 'aprobado'
                    ? 'Aprobado'
                    : currentApprentice.instructorReview.status === 'observaciones'
                      ? 'Con observaciones'
                      : 'Pendiente de revisión'}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-200">
                {currentApprentice.instructorReview.feedback
                  ? currentApprentice.instructorReview.feedback
                  : 'Tu información queda registrada para que el instructor la revise desde su panel.'}
              </p>
            </div>
          )}

          {/* Level and Points */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-800 dark:bg-slate-800/60">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-medium text-slate-500 dark:text-slate-400">
                Nivel actual
              </span>
              <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-white">
                {progress.points} pts
              </span>
            </div>
            <p className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
              {currentLevel.name}
            </p>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
              {currentLevel.message}
            </p>

            <div className="mt-4">
              <div className="flex justify-between text-xs text-slate-500 tabular-nums dark:text-slate-400">
                <span>Progreso de nivel</span>
                <span>
                  {nextLevel
                    ? `Faltan ${nextLevel.minPoints - progress.points} pts para ${nextLevel.name}`
                    : 'Nivel máximo alcanzado'}
                </span>
              </div>
              <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                <div
                  className="h-full bg-emerald-600 transition-all duration-300 dark:bg-emerald-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>
          </div>

          {/* Checklist */}
          <div>
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Avance por secciones
              </h3>
              <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                {completedCount}/{checklist.length} completadas
              </span>
            </div>
            <ul className="mt-3 divide-y divide-slate-100 rounded-xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-slate-950/40">
              {checklist.map((item) => (
                <li key={item.label}>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(item.section);
                      onClose();
                    }}
                    className="flex w-full items-center justify-between gap-3 px-4 py-3 text-left text-sm transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/60"
                  >
                    <span
                      className={
                        item.done
                          ? 'font-medium text-slate-900 dark:text-slate-100'
                          : 'text-slate-600 dark:text-slate-400'
                      }
                    >
                      {item.label}
                    </span>
                    {item.done ? (
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <span className="text-xs font-medium text-blue-600 dark:text-blue-400 shrink-0">
                        Ir
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Badges */}
          <div>
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                Insignias ({progress.unlockedBadges.length}/{BADGES_CATALOG.length})
              </h3>
            </div>
            <div className="mt-3 grid grid-cols-1 gap-2.5">
              {BADGES_CATALOG.map((badge) => {
                const unlocked = progress.unlockedBadges.includes(badge.id);
                return (
                  <div
                    key={badge.id}
                    className={`flex items-start gap-3 rounded-xl border p-3.5 ${
                      unlocked
                        ? 'border-emerald-200 bg-emerald-50/50 dark:border-emerald-800/80 dark:bg-emerald-950/40'
                        : 'border-slate-200 bg-slate-50 opacity-70 dark:border-slate-800 dark:bg-slate-800/40'
                    }`}
                  >
                    <div
                      className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                        unlocked
                          ? 'bg-emerald-600 text-white dark:bg-emerald-500'
                          : 'bg-slate-200 text-slate-500 dark:bg-slate-700 dark:text-slate-400'
                      }`}
                    >
                      <Award className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">
                        {badge.title}
                      </p>
                      <p className="text-xs text-slate-600 dark:text-slate-300">
                        {badge.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Levels Roadmap */}
          <div>
            <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
              Niveles
            </h3>
            <div className="mt-2 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
              {LEVELS.map((lvl) => (
                <div
                  key={lvl.name}
                  className={`flex items-center justify-between rounded-lg px-3 py-2 ${
                    lvl.name === currentLevel.name
                      ? 'bg-slate-900 font-semibold text-white dark:bg-slate-100 dark:text-slate-900'
                      : 'bg-slate-50 dark:bg-slate-800/50'
                  }`}
                >
                  <span>{lvl.name}</span>
                  <span className="font-mono tabular-nums">{lvl.minPoints}+ pts</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-2 border-t border-slate-200 px-6 py-4 dark:border-slate-800">
          {currentApprentice && (
            <button
              type="button"
              onClick={handleExportEvidence}
              className="inline-flex w-full min-h-[40px] items-center justify-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
            >
              <Download className="h-4 w-4" />
              Exportar mi evidencia (.json)
            </button>
          )}
          <button
            type="button"
            onClick={resetProgress}
            className="inline-flex w-full min-h-[40px] items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            <RotateCcw className="h-4 w-4" />
            Reiniciar progreso guardado
          </button>
        </div>
      </div>
    </div>
  );
}
