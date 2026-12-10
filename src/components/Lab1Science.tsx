import {
  ArrowRight,
  CheckCircle2,
  FlaskConical,
  HelpCircle,
  Lightbulb,
  Microscope,
  XCircle,
} from 'lucide-react';
import { useState } from 'react';
import {
  SCIENCE_BRANCHES,
  SCIENCE_CONTRIBUTIONS,
  SCIENCE_DEFINITIONS,
  SCIENCE_HISTORY,
  SCIENTIFIC_METHOD_STEPS,
} from '../data/curriculumData';
import { useProgress } from '../context/ProgressContext';
import { SectionId } from '../types/learning';

interface Lab1ScienceProps {
  onNavigate: (section: SectionId) => void;
}

export function Lab1Science({ onNavigate }: Lab1ScienceProps) {
  const { progress, awardActivity } = useProgress();
  const [selectedDefIdx, setSelectedDefIdx] = useState(0);
  const [selectedEraIdx, setSelectedEraIdx] = useState(0);
  const [activeMethodStep, setActiveMethodStep] = useState(0);

  // Interactive Activity: "Conviértete en científico"
  const [step1Choice, setStep1Choice] = useState<string | null>(null);
  const [step2Choice, setStep2Choice] = useState<string | null>(null);
  const [step3Choice, setStep3Choice] = useState<string | null>(null);
  const [step4Choice, setStep4Choice] = useState<string | null>(null);
  const [submittedChallenge, setSubmittedChallenge] = useState(false);

  const isChallengeCorrect =
    step1Choice === 'b' &&
    step2Choice === 'a' &&
    step3Choice === 'c' &&
    step4Choice === 'b';

  const handleCheckScientist = () => {
    setSubmittedChallenge(true);
    if (isChallengeCorrect) {
      awardActivity('lab1_scientist', 80, 'cientifico_curioso');
    }
  };

  const resetChallenge = () => {
    setStep1Choice(null);
    setStep2Choice(null);
    setStep3Choice(null);
    setStep4Choice(null);
    setSubmittedChallenge(false);
  };

  const currentStep = SCIENTIFIC_METHOD_STEPS[activeMethodStep];

  return (
    <div className="space-y-12">
      {/* Lab Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-10">
        <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
          Laboratorio N.º 1 <span aria-hidden="true">·</span> Competencia: Procesar la información
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
          La Ciencia: Observar, Preguntar y Comprobar
        </h1>
        <p className="mt-3 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
          La palabra ciencia proviene del latín <em className="font-medium text-slate-800 dark:text-slate-100">scientia</em>, que significa conocimiento. Es un conjunto de conocimientos sistemáticamente estructurados obtenidos mediante la observación de patrones regulares, el razonamiento y la experimentación, de los cuales se deducen principios y leyes generales.
        </p>
      </section>

      {/* Conceptos y Definiciones */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8 lg:col-span-5">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Conceptos y definiciones de ciencia
          </h2>
          <p className="mt-2 text-sm text-slate-600 dark:text-slate-400">
            Selecciona cada referente del laboratorio para comparar cómo definen la ciencia.
          </p>
          <div className="mt-5 flex flex-col gap-1.5">
            {SCIENCE_DEFINITIONS.map((item, idx) => (
              <button
                key={item.author}
                type="button"
                onClick={() => setSelectedDefIdx(idx)}
                className={`flex min-h-[42px] items-center justify-between rounded-lg px-4 py-2 text-left text-sm font-medium transition-colors ${
                  selectedDefIdx === idx
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-50 text-slate-700 hover:bg-slate-100 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                <span>{item.author}</span>
                <ArrowRight className="h-4 w-4 shrink-0 opacity-75" />
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8 lg:col-span-7">
          <div>
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Postura seleccionada</p>
            <h3 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
              {SCIENCE_DEFINITIONS[selectedDefIdx].author}
            </h3>
            <p className="mt-4 text-base leading-relaxed text-slate-700 dark:text-slate-200">
              {SCIENCE_DEFINITIONS[selectedDefIdx].detail}
            </p>
          </div>

          <div className="mt-8 rounded-xl bg-slate-50 p-5 dark:bg-slate-800/70">
            <h4 className="font-display text-sm font-bold text-slate-900 dark:text-white">
              ¿Por qué es clave en las organizaciones?
            </h4>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              La ciencia utiliza métodos y técnicas sobre hechos suficientemente objetivos y accesibles a varios observadores, generando predicciones concretas, cuantitativas y comprobables sobre hechos pasados, presentes y futuros.
            </p>
          </div>
        </div>
      </section>

      {/* Aplicaciones y Ramas de la Ciencia */}
      <section>
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          Aplicaciones y ramas de la ciencia
        </h2>
        <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
          Cada rama estudia una parte específica del saber adquirido mediante la experiencia y la investigación.
        </p>

        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {SCIENCE_BRANCHES.map((branch) => (
            <div
              key={branch.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900"
            >
              <div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {branch.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                  {branch.definition}
                </p>
              </div>
              <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
                <strong className="font-semibold text-slate-700 dark:text-slate-200">Ejemplo:</strong>{' '}
                {branch.example}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Aportes + Relación Ciencia y Tecnología */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8 lg:col-span-6">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Aportes e importancia para la sociedad
          </h2>
          <div className="mt-5 space-y-4">
            {SCIENCE_CONTRIBUTIONS.map((item) => (
              <div key={item.title} className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                <h3 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8 lg:col-span-6">
          <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
            Relación entre ciencia y tecnología
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
            Vivimos en un mundo ligado al desarrollo científico y tecnológico en la producción, alimentación, medicina, educación, comunicación y transporte.
          </p>

          <div className="mt-5 space-y-3">
            <div className="rounded-xl bg-blue-50/70 p-4 dark:bg-blue-950/50">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                1. Complemento mutuo
              </p>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                Ambas requieren un método experimental demostrable por repetición. La ciencia se enfoca en desarrollar leyes, y la tecnología aplica esas leyes en objetos observables con los sentidos.
              </p>
            </div>

            <div className="rounded-xl bg-emerald-50/70 p-4 dark:bg-emerald-950/50">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                2. Beneficios cotidianos
              </p>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                Han mejorado las condiciones de vida, elevado la calidad de salud y transformado positivamente nuestro entorno.
              </p>
            </div>

            <div className="rounded-xl bg-amber-50/70 p-4 dark:bg-amber-950/40">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                3. Riesgos cuando no se regulan
              </p>
              <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">
                Su mal uso ha generado aumento de contaminación, sustancias tóxicas, deterioro ambiental, desertización, empobrecimiento de flora y fauna, accidentes y brechas económicas entre países.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Historia y Evolución de la Ciencia */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
              Historia y evolución de la ciencia
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Recorre las épocas clave que transformaron la observación cotidiana en conocimiento sistematizado.
            </p>
          </div>
          <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
            Etapa {selectedEraIdx + 1} de {SCIENCE_HISTORY.length}
          </span>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {SCIENCE_HISTORY.map((era, idx) => (
            <button
              key={era.era}
              type="button"
              onClick={() => setSelectedEraIdx(idx)}
              className={`min-h-[40px] rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                selectedEraIdx === idx
                  ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
              }`}
            >
              {era.era}
            </button>
          ))}
        </div>

        <div className="mt-5 rounded-xl bg-slate-50 p-6 dark:bg-slate-800/70">
          <p className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
            {SCIENCE_HISTORY[selectedEraIdx].period}
          </p>
          <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
            {SCIENCE_HISTORY[selectedEraIdx].era}
          </h3>
          <p className="mt-2 text-base leading-relaxed text-slate-700 dark:text-slate-200">
            {SCIENCE_HISTORY[selectedEraIdx].highlights}
          </p>
        </div>
      </section>

      {/* El Método Científico (Interactive 2-Zone Stage) */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
          ¿Qué es el método científico?
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Es el método de estudio de la naturaleza que incluye técnicas de observación, reglas para el razonamiento y la predicción, ideas sobre la experimentación planificada y modos de comunicar resultados. Haz clic en cada etapa para explorarla.
        </p>

        <div className="mt-6 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          {/* Interactive SVG Cycle */}
          <div className="flex justify-center lg:col-span-5">
            <svg
              viewBox="0 0 320 320"
              className="w-full max-w-[320px]"
              role="img"
              aria-label="Ciclo interactivo de las 6 etapas del método científico"
            >
              <circle
                cx="160"
                cy="160"
                r="105"
                fill="none"
                className="stroke-slate-200 dark:stroke-slate-700"
                strokeWidth="3"
                strokeDasharray="6 4"
              />
              <text
                x="160"
                y="155"
                textAnchor="middle"
                className="fill-slate-900 text-xs font-bold dark:fill-white"
              >
                Método
              </text>
              <text
                x="160"
                y="172"
                textAnchor="middle"
                className="fill-blue-600 text-xs font-bold dark:fill-blue-400"
              >
                Científico
              </text>

              {SCIENTIFIC_METHOD_STEPS.map((st, idx) => {
                const angle = ((idx * 60 - 90) * Math.PI) / 180;
                const x = 160 + 105 * Math.cos(angle);
                const y = 160 + 105 * Math.sin(angle);
                const isActive = activeMethodStep === idx;
                return (
                  <g
                    key={st.step}
                    onClick={() => setActiveMethodStep(idx)}
                    className="cursor-pointer"
                  >
                    <circle
                      cx={x}
                      cy={y}
                      r={isActive ? 26 : 21}
                      className={
                        isActive
                          ? 'fill-blue-600 stroke-blue-700 dark:stroke-blue-400'
                          : 'fill-white stroke-slate-400 dark:fill-slate-800 dark:stroke-slate-600'
                      }
                      strokeWidth="2"
                    />
                    <text
                      x={x}
                      y={y + 4}
                      textAnchor="middle"
                      className={`font-mono text-xs font-bold ${
                        isActive ? 'fill-white' : 'fill-slate-800 dark:fill-slate-100'
                      }`}
                    >
                      0{st.step}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* Step Deck */}
          <div className="space-y-4 lg:col-span-7">
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
              {SCIENTIFIC_METHOD_STEPS.map((st, idx) => (
                <button
                  key={st.step}
                  type="button"
                  onClick={() => setActiveMethodStep(idx)}
                  className={`min-h-[40px] rounded-lg px-3 py-2 text-left text-xs font-semibold transition-colors ${
                    activeMethodStep === idx
                      ? 'bg-blue-600 text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
                  }`}
                >
                  {st.step}. {st.name}
                </button>
              ))}
            </div>

            <div className="rounded-xl bg-slate-50 p-6 dark:bg-slate-800/70">
              <p className="font-mono text-xs font-medium text-blue-600 dark:text-blue-400">
                Etapa 0{currentStep.step} de 06
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-slate-900 dark:text-white">
                {currentStep.name}
              </h3>
              <p className="mt-2 text-sm font-medium text-slate-800 dark:text-slate-100">
                {currentStep.summary}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                {currentStep.detail}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Actividad interactiva: Conviértete en científico */}
      <section className="rounded-2xl border border-blue-200 bg-white p-6 dark:border-blue-900/70 dark:bg-slate-900 sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
              <FlaskConical className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                Actividad interactiva
              </p>
              <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white">
                Conviértete en científico
              </h2>
            </div>
          </div>
          {progress.lab1Completed && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              Reto superado
            </span>
          )}
        </div>

        <div className="mt-5 rounded-xl bg-slate-50 p-5 dark:bg-slate-800/70">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">
            Situación cotidiana:
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            En la cafetería del Centro de Comercio, sirves agua caliente a 85 °C en dos recipientes del mismo tamaño: un vaso metálico y un termo cerámico. Después de 10 minutos, tocas ambos y notas que el vaso metálico perdió calor mucho más rápido, mientras el agua del termo sigue caliente. Aplica el método científico paso a paso para resolver este caso.
          </p>
        </div>

        <div className="mt-6 space-y-6">
          {/* Paso 1 */}
          <div className="space-y-2.5">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
              <HelpCircle className="h-4 w-4 text-blue-600 dark:text-blue-400" />
              1. Observación y problema: ¿Qué pregunta científica surge del hecho observado?
            </h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {[
                { id: 'a', text: '¿Qué marca de café vende más rápido en la cafetería?' },
                { id: 'b', text: '¿Por qué el agua pierde temperatura más rápido en el vaso metálico que en el termo cerámico?' },
                { id: 'c', text: '¿Por qué el agua siempre hierve a 10 °C?' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setStep1Choice(opt.id)}
                  className={`rounded-xl border p-3.5 text-left text-sm transition-colors ${
                    step1Choice === opt.id
                      ? 'border-blue-600 bg-blue-50 font-medium text-blue-950 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </div>

          {/* Paso 2 */}
          <div className="space-y-2.5">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
              <Lightbulb className="h-4 w-4 text-amber-600 dark:text-amber-400" />
              2. Hipótesis: ¿Cuál es una explicación tentativa y comprobable?
            </h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {[
                { id: 'a', text: 'El material metálico transfiere el calor al ambiente más rápido que la cerámica.' },
                { id: 'b', text: 'El agua del vaso metálico se enfría por simple mala suerte del día.' },
                { id: 'c', text: 'Los vasos metálicos cambian la composición química del agua en hielo.' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setStep2Choice(opt.id)}
                  className={`rounded-xl border p-3.5 text-left text-sm transition-colors ${
                    step2Choice === opt.id
                      ? 'border-blue-600 bg-blue-50 font-medium text-blue-950 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </div>

          {/* Paso 3 */}
          <div className="space-y-2.5">
            <h3 className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
              <Microscope className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              3. Experimentación y registro: ¿Cómo comprobarías la hipótesis objetivamente?
            </h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {[
                { id: 'a', text: 'Preguntarle a un amigo cuál recipiente le parece más bonito.' },
                { id: 'b', text: 'Poner agua fría en uno y caliente en otro sin medir el tiempo.' },
                { id: 'c', text: 'Verter la misma cantidad de agua a 85 °C en ambos recipientes y registrar la temperatura con termómetro cada 5 minutos.' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setStep3Choice(opt.id)}
                  className={`rounded-xl border p-3.5 text-left text-sm transition-colors ${
                    step3Choice === opt.id
                      ? 'border-blue-600 bg-blue-50 font-medium text-blue-950 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </div>

          {/* Datos simulados */}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-800/70">
            <p className="text-xs font-semibold text-slate-700 dark:text-slate-200">
              Tabla de registro y análisis de datos simulados (Temperatura del agua en °C):
            </p>
            <div className="mt-3 overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 text-slate-500 dark:border-slate-700 dark:text-slate-400">
                    <th className="py-2 pr-4 font-medium">Recipiente</th>
                    <th className="py-2 pr-4 font-medium">0 min (Inicial)</th>
                    <th className="py-2 pr-4 font-medium">5 min (Durante)</th>
                    <th className="py-2 font-medium">15 min (Final)</th>
                  </tr>
                </thead>
                <tbody className="font-mono tabular-nums text-slate-800 dark:text-slate-200">
                  <tr className="border-b border-slate-100 dark:border-slate-800">
                    <td className="py-2 pr-4 font-sans font-medium">Vaso metálico</td>
                    <td className="py-2 pr-4">85 °C</td>
                    <td className="py-2 pr-4">61 °C</td>
                    <td className="py-2">38 °C</td>
                  </tr>
                  <tr>
                    <td className="py-2 pr-4 font-sans font-medium">Termo cerámico</td>
                    <td className="py-2 pr-4">85 °C</td>
                    <td className="py-2 pr-4">79 °C</td>
                    <td className="py-2">70 °C</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Paso 4 */}
          <div className="space-y-2.5">
            <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
              4. Conclusiones: Según los datos medidos, ¿qué concluyes?
            </h3>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {[
                { id: 'a', text: 'La hipótesis fue refutada: ambos materiales conservan exactamente igual el calor.' },
                { id: 'b', text: 'La hipótesis se comprueba: el vaso metálico perdió 47 °C en 15 min frente a 15 °C del termo cerámico, confirmando mayor pérdida térmica.' },
                { id: 'c', text: 'No se puede concluir nada porque las tablas numéricas no sirven en ciencia.' },
              ].map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setStep4Choice(opt.id)}
                  className={`rounded-xl border p-3.5 text-left text-sm transition-colors ${
                    step4Choice === opt.id
                      ? 'border-blue-600 bg-blue-50 font-medium text-blue-950 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                      : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/50 dark:text-slate-300 dark:hover:bg-slate-800'
                  }`}
                >
                  {opt.text}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={!step1Choice || !step2Choice || !step3Choice || !step4Choice}
            onClick={handleCheckScientist}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            Validar mi investigación científica
          </button>

          {submittedChallenge && (
            <button
              type="button"
              onClick={resetChallenge}
              className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
            >
              Intentar de nuevo
            </button>
          )}
        </div>

        {submittedChallenge && (
          <div
            className={`mt-5 rounded-xl border p-4 ${
              isChallengeCorrect
                ? 'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
                : 'border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100'
            }`}
          >
            <div className="flex items-start gap-3">
              {isChallengeCorrect ? (
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <XCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
              )}
              <div>
                <p className="text-sm font-bold">
                  {isChallengeCorrect
                    ? 'Excelente trabajo científico (+80 pts)'
                    : 'Revisa alguna etapa de tu método'}
                </p>
                <p className="mt-1 text-sm">
                  {isChallengeCorrect
                    ? 'Identificaste correctamente la pregunta de observación, planteaste una hipótesis comprobable, elegiste un experimento controlado con registro de datos y concluiste con base en las mediciones reales.'
                    : 'Asegúrate de formular una pregunta clara sobre la diferencia de enfriamiento, elegir una hipótesis medible, controlar las variables con termómetro y validar la conclusión con la tabla de temperaturas.'}
                </p>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Next Section CTA */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={() => {
            onNavigate('investigacion');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
        >
          Continuar al Laboratorio 2: La Investigación
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
