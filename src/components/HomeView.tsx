import {
  ArrowRight,
  Award,
  Compass,
  Cpu,
  FlaskConical,
  Gamepad2,
  Layers,
  SearchCheck,
} from 'lucide-react';
import { useState } from 'react';
import { BADGES_CATALOG, SENA_PROGRAM_INFO } from '../data/curriculumData';
import { useProgress } from '../context/ProgressContext';
import { SectionId } from '../types/learning';
import { HolidayHollyCorner, WelcomeHolidayBanner } from './ChristmasDecorations';

interface HomeViewProps {
  onNavigate: (section: SectionId) => void;
  onOpenProgress: () => void;
  festiveMode?: boolean;
}

const TRIAD_NODES = [
  {
    id: 'ciencia' as SectionId,
    title: 'La Ciencia',
    role: 'Genera conocimientos y leyes',
    summary:
      'Observa patrones regulares, formula hipótesis, experimenta y construye leyes verificables para comprender el mundo.',
    color: '#2563EB',
  },
  {
    id: 'investigacion' as SectionId,
    title: 'La Investigación',
    role: 'Busca información y comprueba hipótesis',
    summary:
      'Sigue las huellas de los problemas con planificación, objetividad y métodos de campo o laboratorio.',
    color: '#059669',
  },
  {
    id: 'tecnologia' as SectionId,
    title: 'La Tecnología',
    role: 'Aplica saberes en soluciones útiles',
    summary:
      'Transforma la ciencia y la técnica en herramientas, procesos y bienes éticos para resolver necesidades humanas.',
    color: '#D97706',
  },
];

export function HomeView({ onNavigate, onOpenProgress, festiveMode = true }: HomeViewProps) {
  const { progress, currentLevel } = useProgress();
  const [selectedNode, setSelectedNode] = useState(TRIAD_NODES[0]);

  const modules: {
    id: SectionId;
    index: string;
    title: string;
    subtitle: string;
    activity: string;
    icon: typeof FlaskConical;
    accentClass: string;
    done: boolean;
  }[] = [
    {
      id: 'ciencia',
      index: '01',
      title: 'Laboratorio N.º 1: La Ciencia',
      subtitle: 'Conceptos, ramas, historia, relación con la tecnología y etapas del método científico.',
      activity: 'Actividad: Conviértete en científico',
      icon: FlaskConical,
      accentClass: 'text-blue-600 bg-blue-50 dark:text-blue-400 dark:bg-blue-950/60',
      done: progress.lab1Completed,
    },
    {
      id: 'investigacion',
      index: '02',
      title: 'Laboratorio N.º 2: La Investigación',
      subtitle: 'Formas de conocimiento, investigación científica vs. vulgar, características y ambientes.',
      activity: 'Actividad: Detectives de la información',
      icon: SearchCheck,
      accentClass: 'text-emerald-600 bg-emerald-50 dark:text-emerald-400 dark:bg-emerald-950/60',
      done: progress.lab2Completed,
    },
    {
      id: 'tecnologia',
      index: '03',
      title: 'Laboratorio N.º 3: La Tecnología',
      subtitle: 'Origen, edades históricas, vida cotidiana, trabajo, familia, impacto ambiental y ética.',
      activity: 'Actividad: Inventa una solución tecnológica',
      icon: Cpu,
      accentClass: 'text-amber-600 bg-amber-50 dark:text-amber-400 dark:bg-amber-950/60',
      done: Boolean(progress.lab3Invention),
    },
    {
      id: 'integracion',
      index: '04',
      title: 'Integremos los Tres Laboratorios',
      subtitle: 'Cómo se conectan ciencia, investigación y tecnología en un caso organizacional real.',
      activity: 'Caso práctico empresarial interactivo',
      icon: Layers,
      accentClass: 'text-sky-700 bg-sky-50 dark:text-sky-400 dark:bg-sky-950/60',
      done: progress.integrationCompleted,
    },
    {
      id: 'juegos',
      index: '05',
      title: 'Juegos y Retos Interactivos',
      subtitle: 'Ruleta del conocimiento, Verdadero o falso, Une las parejas, ¿Qué harías tú? y Desafío final.',
      activity: '5 juegos con puntaje y retroalimentación',
      icon: Gamepad2,
      accentClass: 'text-indigo-600 bg-indigo-50 dark:text-indigo-400 dark:bg-indigo-950/60',
      done: progress.quizBestScore !== null,
    },
    {
      id: 'mision',
      index: '06',
      title: 'Gran Reto Final: Misión Conocimiento',
      subtitle: 'Resuelve un reto organizacional en 3 etapas y obtén la insignia oficial del programa.',
      activity: 'Insignia: Explorador del conocimiento',
      icon: Compass,
      accentClass: 'text-slate-800 bg-slate-100 dark:text-slate-200 dark:bg-slate-800',
      done: progress.mission.stage3Completed,
    },
  ];

  return (
    <div className="space-y-14">
      <WelcomeHolidayBanner />

      {/* Hero Split */}
      <section className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
        <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900 sm:p-10 lg:col-span-7">
          <HolidayHollyCorner enabled={festiveMode} className="absolute top-3 right-3" />
          <div className="pr-8">
            <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {SENA_PROGRAM_INFO.centro} <span aria-hidden="true">·</span> Competencia: {SENA_PROGRAM_INFO.competencia}
              {festiveMode && (
                <>
                  {' '}
                  <span aria-hidden="true">·</span>{' '}
                  <span className="font-semibold text-red-700 dark:text-red-400">Edición Navidad</span>
                </>
              )}
            </p>

            <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-4xl">
              EXPLORADORES DEL CONOCIMIENTO: CIENCIA, INVESTIGACIÓN Y TECNOLOGÍA
            </h1>

            <p className="mt-4 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Plataforma interactiva de aprendizaje basada en los tres laboratorios del programa de formación. Comprende cómo la ciencia produce leyes, la investigación comprueba hipótesis y la tecnología transforma realidades en la vida cotidiana y en las organizaciones.
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate('ciencia')}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white whitespace-nowrap"
            >
              Comenzar por el Laboratorio 1
              <ArrowRight className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onOpenProgress}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
            >
              <Award className="h-4 w-4 text-emerald-600 dark:text-emerald-400" />
              Ver mi progreso e insignias
            </button>
          </div>
        </div>

        {/* Interactive Knowledge Triad Stage */}
        <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8 lg:col-span-5">
          <div>
            <div className="flex items-center justify-between">
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Tríada del Conocimiento
              </h2>
              <span className="text-xs text-slate-500 dark:text-slate-400">Haz clic en un nodo</span>
            </div>

            {/* Interactive SVG Diagram */}
            <div className="mt-4 flex justify-center">
              <svg
                viewBox="0 0 360 250"
                className="w-full max-w-[360px]"
                role="img"
                aria-label="Diagrama interactivo que conecta Ciencia, Investigación y Tecnología"
              >
                {/* Connecting triangle pathways */}
                <line
                  x1="180"
                  y1="48"
                  x2="78"
                  y2="195"
                  className="stroke-slate-300 dark:stroke-slate-700"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />
                <line
                  x1="180"
                  y1="48"
                  x2="282"
                  y2="195"
                  className="stroke-slate-300 dark:stroke-slate-700"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />
                <line
                  x1="78"
                  y1="195"
                  x2="282"
                  y2="195"
                  className="stroke-slate-300 dark:stroke-slate-700"
                  strokeWidth="2.5"
                  strokeDasharray="5 4"
                />

                {/* Center synthesis node */}
                {festiveMode && (
                  <g aria-hidden="true">
                    <circle
                      cx="180"
                      cy="142"
                      r="40"
                      fill="none"
                      stroke="#059669"
                      strokeWidth="1.5"
                      strokeDasharray="3 3"
                      opacity="0.65"
                    />
                    <polygon
                      points="180,98 182,103 187,103 183,106 184,111 180,108 176,111 177,106 173,103 178,103"
                      fill="#F59E0B"
                    />
                  </g>
                )}
                <circle
                  cx="180"
                  cy="142"
                  r="34"
                  className="fill-slate-50 stroke-slate-200 dark:fill-slate-800 dark:stroke-slate-700"
                  strokeWidth="1.5"
                />
                <text
                  x="180"
                  y="138"
                  textAnchor="middle"
                  className="fill-slate-700 text-[10px] font-semibold dark:fill-slate-200"
                >
                  Solución
                </text>
                <text
                  x="180"
                  y="151"
                  textAnchor="middle"
                  className="fill-slate-500 text-[9px] dark:fill-slate-400"
                >
                  Organizacional
                </text>

                {/* Node 1: Ciencia */}
                <g
                  className="cursor-pointer"
                  onClick={() => setSelectedNode(TRIAD_NODES[0])}
                >
                  <circle
                    cx="180"
                    cy="48"
                    r={selectedNode.id === 'ciencia' ? 32 : 27}
                    className={
                      selectedNode.id === 'ciencia'
                        ? 'fill-blue-600'
                        : 'fill-blue-50 dark:fill-blue-950'
                    }
                    stroke="#2563EB"
                    strokeWidth="2"
                  />
                  <text
                    x="180"
                    y="52"
                    textAnchor="middle"
                    className={`text-[11px] font-bold ${
                      selectedNode.id === 'ciencia'
                        ? 'fill-white'
                        : 'fill-blue-700 dark:fill-blue-300'
                    }`}
                  >
                    Ciencia
                  </text>
                </g>

                {/* Node 2: Investigación */}
                <g
                  className="cursor-pointer"
                  onClick={() => setSelectedNode(TRIAD_NODES[1])}
                >
                  <circle
                    cx="78"
                    cy="195"
                    r={selectedNode.id === 'investigacion' ? 34 : 29}
                    className={
                      selectedNode.id === 'investigacion'
                        ? 'fill-emerald-600'
                        : 'fill-emerald-50 dark:fill-emerald-950'
                    }
                    stroke="#059669"
                    strokeWidth="2"
                  />
                  <text
                    x="78"
                    y="199"
                    textAnchor="middle"
                    className={`text-[10px] font-bold ${
                      selectedNode.id === 'investigacion'
                        ? 'fill-white'
                        : 'fill-emerald-700 dark:fill-emerald-300'
                    }`}
                  >
                    Investigación
                  </text>
                </g>

                {/* Node 3: Tecnología */}
                <g
                  className="cursor-pointer"
                  onClick={() => setSelectedNode(TRIAD_NODES[2])}
                >
                  <circle
                    cx="282"
                    cy="195"
                    r={selectedNode.id === 'tecnologia' ? 34 : 29}
                    className={
                      selectedNode.id === 'tecnologia'
                        ? 'fill-amber-600'
                        : 'fill-amber-50 dark:fill-amber-950'
                    }
                    stroke="#D97706"
                    strokeWidth="2"
                  />
                  <text
                    x="282"
                    y="199"
                    textAnchor="middle"
                    className={`text-[10px] font-bold ${
                      selectedNode.id === 'tecnologia'
                        ? 'fill-white'
                        : 'fill-amber-700 dark:fill-amber-300'
                    }`}
                  >
                    Tecnología
                  </text>
                </g>
              </svg>
            </div>
          </div>

          {/* Active node annotation */}
          <div className="mt-4 rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                {selectedNode.title}
              </h3>
              <button
                type="button"
                onClick={() => onNavigate(selectedNode.id)}
                className="text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400 whitespace-nowrap"
              >
                Abrir laboratorio →
              </button>
            </div>
            <p className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              {selectedNode.role}
            </p>
            <p className="mt-2 text-sm text-slate-700 dark:text-slate-200">{selectedNode.summary}</p>
          </div>
        </div>
      </section>

      {/* Full-width Student Progress & SENA Info Strip */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Puntaje acumulado</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums dark:text-white">
            {progress.points} pts
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">Se guarda automáticamente</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Nivel de explorador</p>
          <p className="mt-1 font-display text-lg font-bold text-slate-900 dark:text-white">
            {currentLevel.name}
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">{currentLevel.message}</p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Insignias obtenidas</p>
          <p className="mt-1 font-mono text-2xl font-semibold text-slate-900 tabular-nums dark:text-white">
            {progress.unlockedBadges.length} / {BADGES_CATALOG.length}
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Completa actividades para desbloquearlas
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
            Resultado de aprendizaje
          </p>
          <p className="mt-1 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-white">
            21060101101
          </p>
          <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
            Instructor: {SENA_PROGRAM_INFO.instructor}
          </p>
        </div>
      </section>

      {/* 6 Learning Modules Grid */}
      <section>
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Ruta de Laboratorios y Retos
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Navega libremente por cada sección sin perder tus avances ni puntajes.
            </p>
          </div>
          <span className="text-xs font-medium text-slate-500 tabular-nums dark:text-slate-400">
            {progress.visitedSections.filter((s) => s !== 'calendario').length} de 7 secciones exploradas
          </span>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {modules.map((mod) => {
            const Icon = mod.icon;
            return (
              <div
                key={mod.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 transition-shadow hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg ${mod.accentClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                      {mod.index} · {mod.done ? 'Completado' : 'Disponible'}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {mod.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {mod.subtitle}
                  </p>
                </div>

                <div className="mt-6 border-t border-slate-100 pt-4 dark:border-slate-800">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    {mod.activity}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(mod.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="mt-3 inline-flex w-full min-h-[40px] items-center justify-between rounded-lg bg-slate-100 px-4 py-2 text-sm font-semibold text-slate-900 transition-colors hover:bg-slate-900 hover:text-white dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-100 dark:hover:text-slate-900"
                  >
                    <span>Explorar sección</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
