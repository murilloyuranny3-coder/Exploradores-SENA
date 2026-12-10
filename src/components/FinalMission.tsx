import {
  Award,
  CheckCircle2,
  Compass,
  Cpu,
  FlaskConical,
  Printer,
  SearchCheck,
} from 'lucide-react';
import { useState } from 'react';
import { useProgress } from '../context/ProgressContext';

export function FinalMission() {
  const { progress, updateMission } = useProgress();
  const mission = progress.mission;

  const [studentName, setStudentName] = useState(mission.studentName);
  const [s1Choice, setS1Choice] = useState<string | null>(mission.stage1Choice);
  const [s2Choice, setS2Choice] = useState<string | null>(mission.stage2Choice);
  const [s2Question, setS2Question] = useState(mission.stage2Question);
  const [s3Choice, setS3Choice] = useState<string | null>(mission.stage3Choice);
  const [s3Proposal, setS3Proposal] = useState(mission.stage3Proposal);
  const [feedback, setFeedback] = useState<string | null>(null);

  const handleStage1 = () => {
    if (s1Choice !== 'b') {
      setFeedback(
        'Etapa 1: Revisa qué ocurre realmente en la organización. El problema central radica en la falta de registro objetivo y trazabilidad en el proceso de información.'
      );
      return;
    }
    setFeedback(
      'Etapa 1 superada: Identificaste y comprendiste el problema organizacional desde la observación científica.'
    );
    updateMission({ stage1Choice: s1Choice, stage1Completed: true, studentName });
  };

  const handleStage2 = () => {
    if (s2Choice !== 'a' || s2Question.trim().length < 12) {
      setFeedback(
        'Etapa 2: Selecciona el método de investigación de campo con instrumentos confiables y escribe una pregunta de investigación clara.'
      );
      return;
    }
    setFeedback(
      'Etapa 2 superada: Formulaste la pregunta investigativa y analizaste los datos objetivos para hallar las causas.'
    );
    updateMission({
      stage2Choice: s2Choice,
      stage2Question: s2Question,
      stage2Completed: true,
      studentName,
    });
  };

  const handleStage3 = () => {
    if (s3Choice !== 'c' || s3Proposal.trim().length < 15) {
      setFeedback(
        'Etapa 3: Elige la solución tecnológica integral (blanda + dura) ética y sostenible, y describe tu propuesta.'
      );
      return;
    }
    setFeedback(
      '¡Misión Conocimiento completada! Has desbloqueado la insignia oficial de Explorador del Conocimiento (+120 pts).'
    );
    updateMission(
      {
        stage3Choice: s3Choice,
        stage3Proposal: s3Proposal,
        stage3Completed: true,
        studentName,
      },
      true
    );
  };

  return (
    <div className="space-y-10">
      {/* Header */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-10">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              Sección 6 <span aria-hidden="true">·</span> Gran Reto Final
            </p>
            <h1 className="mt-2 font-display text-3xl font-bold text-slate-900 dark:text-white sm:text-4xl">
              Misión Conocimiento
            </h1>
            <p className="mt-2 max-w-3xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Asume el rol de investigador encargado de solucionar un problema real en la organización <strong>Centro Logístico Horizonte</strong>: se acumulan quejas por demoras, pérdida de documentos impresos y alto consumo de papel y energía en sus oficinas. Completa las tres etapas para recibir tu insignia oficial.
            </p>
          </div>

          <div className="w-full max-w-xs">
            <label
              htmlFor="explorer-name"
              className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
            >
              Tu nombre completo (para la insignia):
            </label>
            <input
              id="explorer-name"
              type="text"
              value={studentName}
              onChange={(e) => {
                setStudentName(e.target.value);
                updateMission({ studentName: e.target.value });
              }}
              placeholder="Ej: Laura Camila Rodríguez"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500"
            />
          </div>
        </div>

        {/* Stepper progress */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {[
            { num: 1, title: 'Etapa 1: Ciencia', done: mission.stage1Completed },
            { num: 2, title: 'Etapa 2: Investigación', done: mission.stage2Completed },
            { num: 3, title: 'Etapa 3: Tecnología', done: mission.stage3Completed },
          ].map((st) => (
            <div
              key={st.num}
              className={`flex items-center justify-between rounded-xl border px-4 py-3 ${
                st.done
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/50 dark:text-emerald-100'
                  : 'border-slate-200 bg-slate-50 text-slate-700 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300'
              }`}
            >
              <span className="text-sm font-bold">{st.title}</span>
              {st.done ? (
                <CheckCircle2 className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
              ) : (
                <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                  Pendiente
                </span>
              )}
            </div>
          ))}
        </div>
      </section>

      {feedback && (
        <div
          className={`rounded-xl border p-4 text-sm font-medium ${
            feedback.includes('superada') || feedback.includes('completada')
              ? 'border-emerald-200 bg-emerald-50 text-emerald-950 dark:border-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-100'
              : 'border-amber-200 bg-amber-50 text-amber-950 dark:border-amber-800 dark:bg-amber-950/40 dark:text-amber-100'
          }`}
        >
          {feedback}
        </div>
      )}

      {/* ETAPA 1: CIENCIA */}
      <section className="rounded-2xl border border-blue-200 bg-white p-6 dark:border-blue-900/70 dark:bg-slate-900 sm:p-8">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-600 text-white">
            <FlaskConical className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-blue-600 dark:text-blue-400">Etapa 1 de 3</p>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              CIENCIA: Identificar y comprender el problema
            </h2>
          </div>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
          Observas que las demoras ocurren siempre en las mañanas cuando ingresan más de 40 solicitudes por hora y los funcionarios buscan carpetas físicas repetidas veces. ¿Cómo defines científicamente el problema?
        </p>

        <div className="mt-4 space-y-2">
          {[
            { id: 'a', label: 'Es un problema imposible de medir porque depende de la suerte diaria.' },
            {
              id: 'b',
              label:
                'Existe un patrón observable: el sistema manual de archivo genera cuellos de botella proporcionales al volumen de solicitudes, lo que permite formular una hipótesis comprobable.',
            },
            { id: 'c', label: 'Basta con pedirles a los clientes que lleguen otro día.' },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              onClick={() => setS1Choice(opt.id)}
              className={`w-full rounded-xl border p-3.5 text-left text-sm transition-colors ${
                s1Choice === opt.id
                  ? 'border-blue-600 bg-blue-50 font-medium text-blue-950 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-100'
                  : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <button
          type="button"
          disabled={!s1Choice}
          onClick={handleStage1}
          className="mt-5 inline-flex min-h-[44px] items-center rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-blue-700 disabled:opacity-50"
        >
          Completar Etapa 1: Ciencia
        </button>
      </section>

      {/* ETAPA 2: INVESTIGACIÓN */}
      <section
        className={`rounded-2xl border border-emerald-200 bg-white p-6 dark:border-emerald-900/70 dark:bg-slate-900 sm:p-8 ${
          !mission.stage1Completed ? 'opacity-65' : ''
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-600 text-white">
            <SearchCheck className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              Etapa 2 de 3
            </p>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              INVESTIGACIÓN: Buscar información, formular preguntas y analizar datos
            </h2>
          </div>
        </div>

        <div className="mt-4 rounded-xl bg-slate-50 p-4 text-xs text-slate-700 dark:bg-slate-800/70 dark:text-slate-300">
          <p className="font-semibold text-slate-900 dark:text-white">
            Datos recogidos en la organización:
          </p>
          <p className="mt-1">
            • 58 % del tiempo del turno se pierde buscando documentos duplicados en papel. <br />
            • 27 % se pierde por falta de protocolo unificado entre áreas. <br />• 15 % corresponde a tiempo efectivo de atención al usuario.
          </p>
        </div>

        <div className="mt-4 space-y-4">
          <div>
            <label
              htmlFor="m-question"
              className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
            >
              Formula la pregunta central de investigación para este caso:
            </label>
            <input
              id="m-question"
              type="text"
              disabled={!mission.stage1Completed}
              value={s2Question}
              onChange={(e) => setS2Question(e.target.value)}
              placeholder="Ej: ¿Cómo afecta la duplicidad de archivo físico los tiempos de respuesta al cliente?"
              className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none disabled:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:disabled:bg-slate-800/40"
            />
          </div>

          <div className="space-y-2">
            <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
              ¿Qué estrategia investigativa garantiza objetividad y validez?
            </p>
            {[
              {
                id: 'a',
                label:
                  'Aplicar una investigación de campo planificada y objetiva, usando registros cronometrados, muestreo de trámites y análisis estadístico de causas.',
              },
              {
                id: 'b',
                label: 'Hacer una investigación vulgar preguntando opiniones sin registrar cifras.',
              },
            ].map((opt) => (
              <button
                key={opt.id}
                type="button"
                disabled={!mission.stage1Completed}
                onClick={() => setS2Choice(opt.id)}
                className={`w-full rounded-xl border p-3.5 text-left text-sm transition-colors ${
                  s2Choice === opt.id
                    ? 'border-emerald-600 bg-emerald-50 font-medium text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-100'
                    : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <button
          type="button"
          disabled={!mission.stage1Completed || !s2Choice || s2Question.trim().length < 12}
          onClick={handleStage2}
          className="mt-5 inline-flex min-h-[44px] items-center rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-emerald-700 disabled:opacity-50"
        >
          Completar Etapa 2: Investigación
        </button>
      </section>

      {/* ETAPA 3: TECNOLOGÍA */}
      <section
        className={`rounded-2xl border border-amber-200 bg-white p-6 dark:border-amber-900/70 dark:bg-slate-900 sm:p-8 ${
          !mission.stage2Completed ? 'opacity-65' : ''
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-600 text-white">
            <Cpu className="h-5 w-5" />
          </div>
          <div>
            <p className="text-xs font-medium text-amber-700 dark:text-amber-400">Etapa 3 de 3</p>
            <h2 className="font-display text-xl font-bold text-slate-900 dark:text-white">
              TECNOLOGÍA: Proponer una solución tecnológica ética y sostenible
            </h2>
          </div>
        </div>

        <div className="mt-4 space-y-2">
          <p className="text-sm font-semibold text-slate-800 dark:text-slate-200">
            Selecciona el enfoque tecnológico más adecuado para la organización:
          </p>
          {[
            {
              id: 'a',
              label: 'Imprimir tres copias de seguridad en papel de cada solicitud nueva.',
            },
            {
              id: 'b',
              label: 'Publicar las solicitudes de los clientes en una red social abierta.',
            },
            {
              id: 'c',
              label:
                'Integrar un sistema digital seguro con protocolo único (tecnología blanda + dura), capacitación del equipo y reducción del consumo de papel y energía.',
            },
          ].map((opt) => (
            <button
              key={opt.id}
              type="button"
              disabled={!mission.stage2Completed}
              onClick={() => setS3Choice(opt.id)}
              className={`w-full rounded-xl border p-3.5 text-left text-sm transition-colors ${
                s3Choice === opt.id
                  ? 'border-amber-600 bg-amber-50 font-medium text-amber-950 dark:border-amber-500 dark:bg-amber-950/60 dark:text-amber-100'
                  : 'border-slate-200 bg-slate-50 text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200 dark:hover:bg-slate-800'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="mt-4">
          <label
            htmlFor="m-proposal"
            className="block text-sm font-semibold text-slate-800 dark:text-slate-200"
          >
            Describe brevemente cómo implementarías la solución y qué beneficio ético/ambiental aporta:
          </label>
          <textarea
            id="m-proposal"
            rows={3}
            disabled={!mission.stage2Completed}
            value={s3Proposal}
            onChange={(e) => setS3Proposal(e.target.value)}
            placeholder="Ej: Digitalizar el registro único con control de acceso seguro para proteger datos confidenciales y eliminar el desperdicio de papel..."
            className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-600 focus:outline-none disabled:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:disabled:bg-slate-800/40"
          />
        </div>

        <button
          type="button"
          disabled={!mission.stage2Completed || !s3Choice || s3Proposal.trim().length < 15}
          onClick={handleStage3}
          className="mt-5 inline-flex min-h-[44px] items-center rounded-lg bg-amber-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-amber-700 disabled:opacity-50"
        >
          Finalizar Misión y reclamar insignia
        </button>
      </section>

      {/* INSIGNIA SIMBÓLICA: EXPLORADOR DEL CONOCIMIENTO */}
      {mission.stage3Completed && (
        <section className="rounded-2xl border-2 border-emerald-500 bg-white p-8 text-center dark:bg-slate-900">
          <div className="mx-auto flex max-w-xl flex-col items-center">
            <svg
              viewBox="0 0 120 120"
              className="h-28 w-28"
              role="img"
              aria-label="Insignia simbólica Explorador del conocimiento"
            >
              <circle
                cx="60"
                cy="60"
                r="54"
                className="fill-emerald-50 stroke-emerald-600 dark:fill-emerald-950 dark:stroke-emerald-500"
                strokeWidth="4"
              />
              <circle
                cx="60"
                cy="60"
                r="44"
                className="fill-white stroke-emerald-500 dark:fill-slate-900 dark:stroke-emerald-400"
                strokeWidth="1.5"
                strokeDasharray="4 3"
              />
              <polygon
                points="60,22 70,46 96,48 76,65 82,91 60,77 38,91 44,65 24,48 50,46"
                className="fill-emerald-600 dark:fill-emerald-500"
              />
              <circle cx="60" cy="60" r="10" className="fill-white dark:fill-slate-900" />
            </svg>

            <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-emerald-700 dark:text-emerald-400">
              Reconocimiento Oficial SENA · Centro de Comercio
            </p>
            <h2 className="mt-1 font-display text-3xl font-bold text-slate-900 dark:text-white">
              Insignia: Explorador del conocimiento
            </h2>
            <p className="mt-2 text-base font-semibold text-slate-800 dark:text-slate-100">
              Otorgada a: {studentName.trim() || 'Aprendiz SENA'}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
              Por integrar exitosamente los fundamentos de <strong>La Ciencia</strong>, <strong>La Investigación</strong> y <strong>La Tecnología</strong> para resolver necesidades reales de información en una organización.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-100">
                <Award className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
                Puntaje total: {progress.points} pts
              </div>
              <div className="inline-flex items-center gap-2 rounded-lg bg-slate-100 px-4 py-2 text-xs font-semibold text-slate-800 dark:bg-slate-800 dark:text-slate-100">
                <Compass className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                3 de 3 etapas cumplidas
              </div>
              <button
                type="button"
                onClick={() => window.print()}
                className="no-print inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
              >
                <Printer className="h-4 w-4" />
                Imprimir reconocimiento
              </button>
            </div>
          </div>
        </section>
      )}
    </div>
  );
}
