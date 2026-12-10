import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Compass,
  FlaskConical,
  SearchCheck,
  Trees,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import {
  KNOWLEDGE_FORMS,
  RESEARCHER_TRAITS,
  RESEARCH_CHARACTERISTICS,
  RESEARCH_ENVIRONMENTS,
} from '../data/curriculumData';
import { useProgress } from '../context/ProgressContext';
import { SectionId } from '../types/learning';

interface Lab2ResearchProps {
  onNavigate: (section: SectionId) => void;
}

const DETECTIVE_CASES = [
  {
    id: 'case1',
    situation:
      'Una persona sabe que cuando el cielo se torna gris oscuro y baja la temperatura es probable que llueva, porque lo ha visto toda su vida sin hacer mediciones.',
    correctForm: 'cotidiano',
    explanation: 'Es conocimiento cotidiano (o vulgar): adquirido por vivencias diarias sin experimentación consciente.',
  },
  {
    id: 'case2',
    situation:
      'Un creyente acepta las enseñanzas de un texto sagrado por convicción espiritual, sin exigir pruebas físicas de laboratorio.',
    correctForm: 'religioso',
    explanation: 'Es conocimiento revelado o religioso: proviene de libros sagrados o revelación y se acepta por fe.',
  },
  {
    id: 'case3',
    situation:
      'Un grupo de pensadores debate metódicamente sobre qué es la justicia y cuál es el propósito de la existencia humana, admitiendo distintas posturas.',
    correctForm: 'filosofico',
    explanation: 'Es conocimiento filosófico: reflexión sistemática sobre verdades fundamentales, abierta a múltiples visiones.',
  },
  {
    id: 'case4',
    situation:
      'Un equipo de científicos realiza pruebas controladas, registra datos numéricos y publica sus hallazgos para que otros investigadores los verifiquen o corrijan.',
    correctForm: 'cientifico',
    explanation: 'Es conocimiento científico: producto de investigación y experimentación sistemática abierta a revisión.',
  },
];

export function Lab2Research({ onNavigate }: Lab2ResearchProps) {
  const { progress, saveDetectiveCase } = useProgress();
  const [selectedKnowledgeIdx, setSelectedKnowledgeIdx] = useState(0);
  const [selectedCharIdx, setSelectedCharIdx] = useState(0);
  const [selectedEnv, setSelectedEnv] = useState<'laboratorio' | 'campo'>('laboratorio');

  const [matches, setMatches] = useState<Record<string, string>>(
    progress.detectiveCase.knowledgeMatches
  );
  const [envChoice, setEnvChoice] = useState<'campo' | 'laboratorio' | null>(
    progress.detectiveCase.selectedEnvironment
  );
  const [reasoning, setReasoning] = useState(progress.detectiveCase.reasoning);
  const [detectiveSubmitted, setDetectiveSubmitted] = useState(progress.detectiveCase.submitted);

  const knowledgeScore = DETECTIVE_CASES.filter(
    (c) => matches[c.id] === c.correctForm
  ).length;
  const isEnvCorrect = envChoice === 'campo';
  const hasReasoning = reasoning.trim().length >= 20;
  const allDetectiveCorrect =
    knowledgeScore === DETECTIVE_CASES.length && isEnvCorrect && hasReasoning;

  const handleDetectiveSubmit = () => {
    setDetectiveSubmitted(true);
    saveDetectiveCase(
      {
        knowledgeMatches: matches,
        selectedEnvironment: envChoice,
        reasoning,
        submitted: true,
      },
      allDetectiveCorrect
    );
  };

  const activeKnowledge = KNOWLEDGE_FORMS[selectedKnowledgeIdx];
  const activeEnvObj = RESEARCH_ENVIRONMENTS.find((e) => e.id === selectedEnv)!;

  return (
    <div className="space-y-12">
      {/* Lab Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-10">
        <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
          Laboratorio N.º 2 <span aria-hidden="true">·</span> Competencia: Procesar la información
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
          La Investigación: Seguir las Huellas del Conocimiento
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          Antes de investigar debemos comprender qué queremos conocer. La palabra investigación proviene del latín <em className="font-medium text-slate-800 dark:text-slate-100">in</em> (en) y <em className="font-medium text-slate-800 dark:text-slate-100">vestigare</em> (hallar, indagar, seguir vestigios o &quot;seguir las huellas&quot;).
        </p>
      </section>

      {/* Formas de conocimiento */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          ¿Qué es el conocimiento y cuáles son sus formas?
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Los seres humanos utilizamos cuatro formas de conocimiento que cumplen funciones distintas en nuestra vida. Explora cada una.
        </p>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="flex flex-col gap-2 lg:col-span-5">
            {KNOWLEDGE_FORMS.map((form, idx) => (
              <button
                key={form.id}
                type="button"
                onClick={() => setSelectedKnowledgeIdx(idx)}
                className={`flex min-h-[48px] items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-semibold transition-colors ${
                  selectedKnowledgeIdx === idx
                    ? 'border-emerald-600 bg-emerald-600 text-white'
                    : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <span>{form.name}</span>
                <ArrowRight className="h-4 w-4 shrink-0" />
              </button>
            ))}
          </div>

          <div className="rounded-xl bg-slate-50 p-6 dark:bg-slate-800/70 lg:col-span-7">
            <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              {activeKnowledge.name}
            </h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
              {activeKnowledge.description}
            </p>

            <div className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-200 pt-4 dark:border-slate-700 sm:grid-cols-2">
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">Origen</p>
                <p className="mt-1 text-sm text-slate-800 dark:text-slate-200">
                  {activeKnowledge.origin}
                </p>
              </div>
              <div>
                <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                  Criterio de validación
                </p>
                <p className="mt-1 text-sm text-slate-800 dark:text-slate-200">
                  {activeKnowledge.verification}
                </p>
              </div>
            </div>

            <div className="mt-4 rounded-lg bg-white p-3.5 text-xs text-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <strong className="font-semibold text-emerald-700 dark:text-emerald-400">
                Ejemplo práctico:
              </strong>{' '}
              {activeKnowledge.example}
            </div>
          </div>
        </div>
      </section>

      {/* Investigación científica vs vulgar + Origen e Investigador */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8 lg:col-span-7">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Investigación científica vs. investigación vulgar
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
            No toda indagación es científica. Además, investigación y método científico no son sinónimos: la investigación es el proceso por el cual se lleva a cabo el método científico usando la observación como técnica fundamental.
          </p>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/60">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Investigación vulgar
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-300">
                <li>• Diligencia hecha por cualquier persona.</li>
                <li>• Se realiza de la forma que personalmente le parezca más apropiada.</li>
                <li>• Suele tener importancia únicamente para quien realiza la búsqueda.</li>
              </ul>
            </div>

            <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-5 dark:border-emerald-900/70 dark:bg-emerald-950/40">
              <h3 className="font-display text-base font-bold text-emerald-950 dark:text-emerald-200">
                Investigación científica
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-emerald-950 dark:text-emerald-100">
                <li>• Búsqueda planificada, sistemática, controlada y crítica.</li>
                <li>• Utiliza instrumentos metodológicos y confrontación empírica.</li>
                <li>• Reviste importancia para toda la comunidad científica y la sociedad.</li>
              </ul>
            </div>
          </div>

          <div className="mt-5 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              ¿Qué es la investigación científica y para qué sirve?
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Es el procedimiento utilizado para detectar problemas, formular hipótesis, recolectar datos, contrastarlos, comprobar soluciones, formular teorías y obtener nuevos conocimientos que inciden en la sociedad (incluyendo la investigación tecnológica para tecnologías blandas o duras).
            </p>
          </div>
        </div>

        {/* Origen de las investigaciones y perfil del investigador */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8 lg:col-span-5">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Origen y perfil del investigador
          </h2>
          <div className="mt-4 rounded-xl bg-slate-900 p-4 text-white dark:bg-slate-800">
            <p className="text-xs font-medium text-emerald-300">Origen de las investigaciones</p>
            <p className="mt-1 font-display text-base font-bold">
              Investigaciones → Ideas → Primer acercamiento a la realidad que habrá de investigarse
            </p>
          </div>

          <h3 className="mt-5 font-display text-sm font-bold text-slate-900 dark:text-white">
            Características del investigador (SENA):
          </h3>
          <ul className="mt-2.5 grid grid-cols-1 gap-2 text-sm text-slate-700 dark:text-slate-300">
            {RESEARCHER_TRAITS.map((trait) => (
              <li
                key={trait}
                className="flex items-start gap-2 rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-800/60"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                <span>{trait}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 5 Características de la Investigación Científica */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Características de la investigación científica
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Para que una investigación sea realmente científica debe cumplir estos cinco pilares fundamentales.
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {RESEARCH_CHARACTERISTICS.map((char, idx) => (
            <button
              key={char.name}
              type="button"
              onClick={() => setSelectedCharIdx(idx)}
              className={`min-h-[40px] rounded-lg px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                selectedCharIdx === idx
                  ? 'bg-emerald-600 text-white'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {idx + 1}. {char.name}
            </button>
          ))}
        </div>

        <div className="mt-5 rounded-xl bg-slate-50 p-6 dark:bg-slate-800/70">
          <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            {RESEARCH_CHARACTERISTICS[selectedCharIdx].name}
          </h3>
          <p className="mt-2 text-base leading-relaxed text-slate-700 dark:text-slate-200">
            {RESEARCH_CHARACTERISTICS[selectedCharIdx].description}
          </p>
        </div>
      </section>

      {/* Ambientes de investigación: Campo vs Laboratorio */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Ambientes de investigación: campo y laboratorio
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              La elección del ambiente depende de la naturaleza del problema investigado. Alterna entre ambos para comparar.
            </p>
          </div>

          <div className="inline-flex rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setSelectedEnv('laboratorio')}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                selectedEnv === 'laboratorio'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <FlaskConical className="h-4 w-4" />
              Laboratorio
            </button>
            <button
              type="button"
              onClick={() => setSelectedEnv('campo')}
              className={`inline-flex min-h-[40px] items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition-colors whitespace-nowrap ${
                selectedEnv === 'campo'
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              <Trees className="h-4 w-4" />
              Campo
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="space-y-4 rounded-xl bg-slate-50 p-5 dark:bg-slate-800/70 lg:col-span-5">
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              Balance metodológico
            </p>
            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-200">
                <span>Control de variables y precisión</span>
                <span className="font-mono tabular-nums">
                  {selectedEnv === 'laboratorio' ? 'Muy alto (95%)' : 'Moderado (55%)'}
                </span>
              </div>
              <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                <div
                  className="h-full bg-blue-600 transition-all duration-300"
                  style={{ width: selectedEnv === 'laboratorio' ? '95%' : '55%' }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-xs font-medium text-slate-700 dark:text-slate-200">
                <span>Facilidad de generalización a la vida real</span>
                <span className="font-mono tabular-nums">
                  {selectedEnv === 'campo' ? 'Muy alta (90%)' : 'Limitada (50%)'}
                </span>
              </div>
              <div className="mt-1.5 h-2.5 w-full overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
                <div
                  className="h-full bg-emerald-600 transition-all duration-300"
                  style={{ width: selectedEnv === 'campo' ? '90%' : '50%' }}
                />
              </div>
            </div>

            <p className="pt-2 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
              <strong className="font-semibold text-slate-800 dark:text-slate-100">
                Cuándo elegirlo:
              </strong>{' '}
              {activeEnvObj.whenToUse}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-5 dark:border-emerald-900/70 dark:bg-emerald-950/30">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Ventajas
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                {activeEnvObj.strengths.map((s) => (
                  <li key={s}>• {s}</li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-amber-200 bg-amber-50/40 p-5 dark:border-amber-900/70 dark:bg-amber-950/30">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                Limitación
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-700 dark:text-slate-200">
                {activeEnvObj.limitations.map((l) => (
                  <li key={l}>• {l}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Actividad interactiva: Detectives de la información */}
      <section className="rounded-2xl border border-emerald-200 bg-white p-6 dark:border-emerald-900/70 dark:bg-slate-900 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white">
              <SearchCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                Actividad interactiva
              </p>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Detectives de la información
              </h2>
            </div>
          </div>

          {progress.lab2Completed && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              Misión de detective completada
            </span>
          )}
        </div>

        {/* Parte 1 */}
        <div className="mt-6">
          <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
            Parte 1: Identifica el tipo de conocimiento en cada situación
          </h3>
          <div className="mt-4 space-y-4">
            {DETECTIVE_CASES.map((item, idx) => {
              const selected = matches[item.id] || '';
              const isCorrect = selected === item.correctForm;
              return (
                <div
                  key={item.id}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-800/60"
                >
                  <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                    Situación {idx + 1}: {item.situation}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {[
                      { id: 'cotidiano', label: 'Cotidiano' },
                      { id: 'religioso', label: 'Religioso / Revelado' },
                      { id: 'filosofico', label: 'Filosófico' },
                      { id: 'cientifico', label: 'Científico' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => {
                          setMatches((prev) => ({ ...prev, [item.id]: opt.id }));
                          setDetectiveSubmitted(false);
                        }}
                        className={`min-h-[40px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                          selected === opt.id
                            ? 'bg-emerald-600 text-white'
                            : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-700'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                  {detectiveSubmitted && (
                    <p
                      className={`mt-2.5 flex items-center gap-1.5 text-xs font-medium ${
                        isCorrect
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : 'text-amber-700 dark:text-amber-400'
                      }`}
                    >
                      {isCorrect ? (
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                      ) : (
                        <XCircle className="h-4 w-4 shrink-0" />
                      )}
                      {item.explanation}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Parte 2 */}
        <div className="mt-8 rounded-xl border border-slate-200 bg-slate-50 p-5 dark:border-slate-700 dark:bg-slate-800/60">
          <div className="flex items-start gap-3">
            <Building2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400" />
            <div>
              <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Parte 2: Caso organizacional — ¿Campo o Laboratorio?
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                Un supermercado comercial quiere investigar por qué disminuyó la satisfacción de los clientes en las cajas de pago durante los fines de semana y cómo mejorar el flujo real de atención.
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => {
                setEnvChoice('campo');
                setDetectiveSubmitted(false);
              }}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                envChoice === 'campo'
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <Compass className="h-4 w-4" />
              Investigación de Campo
            </button>
            <button
              type="button"
              onClick={() => {
                setEnvChoice('laboratorio');
                setDetectiveSubmitted(false);
              }}
              className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold transition-colors ${
                envChoice === 'laboratorio'
                  ? 'border-emerald-600 bg-emerald-600 text-white'
                  : 'border-slate-300 bg-white text-slate-800 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-200 dark:hover:bg-slate-700'
              }`}
            >
              <FlaskConical className="h-4 w-4" />
              Investigación de Laboratorio
            </button>
          </div>

          <div className="mt-4">
            <label
              htmlFor="detective-reasoning"
              className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              Explica por qué conviene ese ambiente de investigación (mínimo 20 caracteres):
            </label>
            <textarea
              id="detective-reasoning"
              rows={3}
              value={reasoning}
              onChange={(e) => setReasoning(e.target.value)}
              placeholder="Ej: Conviene una investigación de campo porque ocurre en el entorno real de los clientes y permite observar comportamientos auténticos para generalizar soluciones..."
              className="mt-2 w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
          </div>
        </div>

        <div className="mt-6 flex items-center gap-3">
          <button
            type="button"
            disabled={
              Object.keys(matches).length < DETECTIVE_CASES.length ||
              !envChoice ||
              reasoning.trim().length < 20
            }
            onClick={handleDetectiveSubmit}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Verificar caso de detective
          </button>
        </div>

        {detectiveSubmitted && (
          <div
            className={`mt-5 rounded-xl border p-4 ${
              allDetectiveCorrect
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
                : 'border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100'
            }`}
          >
            <p className="text-sm font-bold">
              {allDetectiveCorrect
                ? 'Caso resuelto con éxito (+80 pts)'
                : `Clasificaste ${knowledgeScore} de ${DETECTIVE_CASES.length} conocimientos correctamente.`}
            </p>
            <p className="mt-1 text-sm">
              {isEnvCorrect
                ? 'Tu elección de ambiente de campo es acertada: permite observar la dinámica real de la tienda y generalizar mejoras prácticas directamente al punto de venta.'
                : 'En este caso empresarial conviene la investigación de campo, ya que el ambiente artificial de laboratorio dificultaría replicar el comportamiento espontáneo de las filas en horas pico.'}
            </p>
          </div>
        )}
      </section>

      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            onNavigate('tecnologia');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
        >
          Continuar al Laboratorio 3: La Tecnología
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
