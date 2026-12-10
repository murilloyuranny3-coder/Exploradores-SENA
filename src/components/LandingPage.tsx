import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  FlaskConical,
  GraduationCap,
  KeyRound,
  Moon,
  SearchCheck,
  Shield,
  Snowflake,
  Sun,
  UserPlus,
  Users,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { SENA_PROGRAM_INFO } from '../data/curriculumData';
import { CalendarView } from './CalendarView';
import {
  HolidayHollyCorner,
  HolidayLightsBorder,
  HolidayScienceTree,
  WelcomeHolidayBanner,
} from './ChristmasDecorations';
import { SenaLogo } from './SenaLogo';

interface LandingPageProps {
  isDark: boolean;
  onToggleTheme: () => void;
  festiveMode: boolean;
  onToggleFestive: () => void;
}

export function LandingPage({
  isDark,
  onToggleTheme,
  festiveMode,
  onToggleFestive,
}: LandingPageProps) {
  const {
    apprentices,
    instructor,
    registerApprentice,
    loginApprentice,
    setupSingleInstructor,
    loginInstructor,
    resetInstructorConfig,
  } = useProgress();

  // Apprentice state
  const [apprenticeTab, setApprenticeTab] = useState<'nuevo' | 'existente'>(
    apprentices.length > 0 ? 'existente' : 'nuevo'
  );
  const [fullName, setFullName] = useState('');
  const [documentId, setDocumentId] = useState('');
  const [ficha, setFicha] = useState('');
  const [apprenticeError, setApprenticeError] = useState<string | null>(null);

  // Instructor (Single Admin) state
  const [adminName, setAdminName] = useState(SENA_PROGRAM_INFO.instructor);
  const [adminPin, setAdminPin] = useState('');
  const [instructorError, setInstructorError] = useState<string | null>(null);
  const [confirmResetAdmin, setConfirmResetAdmin] = useState(false);

  const handleRegisterApprentice = (e: FormEvent) => {
    e.preventDefault();
    setApprenticeError(null);
    const res = registerApprentice(fullName, documentId, ficha);
    if (!res.ok) {
      setApprenticeError(res.error || 'No se pudo completar el registro.');
    }
  };

  const handleInstructorSubmit = (e: FormEvent) => {
    e.preventDefault();
    setInstructorError(null);
    if (!instructor) {
      const res = setupSingleInstructor(adminName, adminPin);
      if (!res.ok) setInstructorError(res.error || 'No se pudo configurar el administrador.');
    } else {
      const res = loginInstructor(adminPin);
      if (!res.ok) setInstructorError(res.error || 'Clave incorrecta.');
    }
  };

  const scrollToAccess = () => {
    document.getElementById('acceso-roles')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      {/* Strict 3-zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-3 px-4 sm:gap-8 sm:px-6">
          <a
            href="#inicio"
            className="inline-flex items-center gap-2 font-display text-base font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 sm:text-lg"
          >
            <SenaLogo className="h-7 w-7 shrink-0" />
            <span>Exploradores SENA</span>
          </a>

          <nav aria-label="Navegación de inicio" className="hidden md:flex items-center gap-6">
            <a
              href="#inicio"
              className="py-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white whitespace-nowrap shrink-0"
            >
              Propuesta
            </a>
            <a
              href="#modulos"
              className="py-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white whitespace-nowrap shrink-0"
            >
              Laboratorios
            </a>
            <a
              href="#calendario"
              className="py-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white whitespace-nowrap shrink-0"
            >
              Calendario
            </a>
            <a
              href="#acceso-roles"
              className="py-2 text-sm font-medium text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white whitespace-nowrap shrink-0"
            >
              Acceso por Rol
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={scrollToAccess}
              className="inline-flex min-h-[38px] sm:min-h-[40px] items-center justify-center rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white sm:px-4 sm:text-sm whitespace-nowrap shrink-0"
            >
              Ingresar ahora
            </button>
          </div>
        </div>
      </header>

      {/* Utility sub-bar for theme toggle and SENA context */}
      <div className="border-b border-slate-200 bg-slate-100/70 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6">
          <span className="text-slate-600 dark:text-slate-400">
            {SENA_PROGRAM_INFO.centro} <span aria-hidden="true">·</span> {SENA_PROGRAM_INFO.competencia}
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onToggleFestive}
              aria-pressed={festiveMode}
              className={`inline-flex min-h-[32px] items-center gap-1.5 rounded-md border px-2.5 py-1 font-semibold transition-colors whitespace-nowrap ${
                festiveMode
                  ? 'border-red-200 bg-red-50 text-red-700 hover:bg-red-100 dark:border-red-900/70 dark:bg-red-950/50 dark:text-red-300'
                  : 'border-slate-300 bg-white text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              <Snowflake className="h-3.5 w-3.5" />
              <span>{festiveMode ? 'Navidad activa' : 'Modo Navidad'}</span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1 font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
            >
              {isDark ? (
                <Sun className="h-3.5 w-3.5 text-amber-400" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-slate-600" />
              )}
              <span>{isDark ? 'Modo claro' : 'Modo oscuro'}</span>
            </button>
          </div>
        </div>
      </div>

      <HolidayLightsBorder enabled={festiveMode} />

      <main className="mx-auto max-w-[1200px] space-y-16 px-4 py-10 sm:px-6 sm:py-14">
        {/* Imagen de Inicio */}
        <section id="inicio" className="space-y-8">
          <WelcomeHolidayBanner />

          {/* Hero Proposition */}
          <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-7 dark:border-slate-800 dark:bg-slate-900 sm:p-10 lg:col-span-7">
            <HolidayHollyCorner enabled={festiveMode} className="absolute top-3 right-3" />
            <div className="pr-8">
              <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                Resultado de Aprendizaje 21060101101 <span aria-hidden="true">·</span> Instructor: {SENA_PROGRAM_INFO.instructor}
                {festiveMode && (
                  <>
                    {' '}
                    <span aria-hidden="true">·</span>{' '}
                    <span className="text-red-700 dark:text-red-400">Edición Especial de Navidad</span>
                  </>
                )}
              </p>

              <h1 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl">
                EXPLORADORES DEL CONOCIMIENTO: CIENCIA, INVESTIGACIÓN Y TECNOLOGÍA
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300">
                Entorno educativo interactivo para integrar los tres laboratorios del programa. Cada aprendiz explora los contenidos, supera retos, diseña propuestas tecnológicas y acumula insignias; el instructor único revisa entregas, calificaciones y emite retroalimentación centralizada.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={scrollToAccess}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white whitespace-nowrap"
                >
                  Seleccionar mi rol e ingresar
                  <ArrowRight className="h-4 w-4" />
                </button>
                <a
                  href="#modulos"
                  className="inline-flex min-h-[44px] items-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
                >
                  Ver contenidos del programa
                </a>
              </div>
              <HolidayScienceTree enabled={festiveMode} />
            </div>
          </div>

          {/* Visual System Architecture Summary */}
          <div className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8 lg:col-span-5">
            <div>
              <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                Arquitectura de Roles
              </h2>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                Flujo organizado entre múltiples aprendices y un único administrador revisor.
              </p>

              <div className="mt-6 space-y-4">
                <div className="rounded-xl border border-blue-200 bg-blue-50/60 p-4 dark:border-blue-900/70 dark:bg-blue-950/30">
                  <div className="flex items-center gap-2.5">
                    <Users className="h-5 w-5 text-blue-600 dark:text-blue-400" />
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      Múltiples Aprendices
                    </h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    Cada aprendiz ingresa con su documento y ficha SENA, desarrolla los 3 laboratorios, juegos y misión final, y puede exportar su archivo de evidencia.
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 dark:border-emerald-900/70 dark:bg-emerald-950/30">
                  <div className="flex items-center gap-2.5">
                    <Shield className="h-5 w-5 text-emerald-600 dark:text-emerald-400" />
                    <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      Un Único Administrador (Instructor)
                    </h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300">
                    Una sola cuenta administradora protegida con clave accede al panel de revisión para inspeccionar entregas, aprobar evidencias y dejar observaciones.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-2 gap-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Aprendices registrados</p>
                <p className="font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                  {apprentices.length}
                </p>
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400">Administrador único</p>
                <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
                  {instructor ? instructor.adminName : 'Pendiente por configurar'}
                </p>
              </div>
            </div>
          </div>
          </div>
        </section>

        {/* Módulos de Aprendizaje */}
        <section id="modulos" className="space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Contenidos que reúne la plataforma
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Basado íntegramente en los tres laboratorios del Centro de Comercio — SENA.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-blue-600 dark:bg-blue-950/60 dark:text-blue-400">
                  <FlaskConical className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  01. Laboratorio: La Ciencia
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Definiciones, ramas científicas, historia desde la prehistoria hasta el siglo XX, relación con la tecnología, las 6 etapas del método científico y la actividad práctica &ldquo;Conviértete en científico&rdquo;.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600 dark:bg-emerald-950/60 dark:text-emerald-400">
                  <SearchCheck className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  02. Laboratorio: La Investigación
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Cuatro formas de conocimiento, investigación científica frente a investigación vulgar, características de rigurosidad, ambientes de campo y laboratorio, y el reto &ldquo;Detectives de la información&rdquo;.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-50 text-amber-600 dark:bg-amber-950/60 dark:text-amber-400">
                  <Cpu className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  03. Laboratorio: La Tecnología
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Origen y edades tecnológicas, clasificación (blanda/dura), impactos en mente, trabajo, familia y medio ambiente, uso ético y la ficha creativa &ldquo;Inventa una solución tecnológica&rdquo;.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                  <CheckCircle2 className="h-5 w-5" />
                </div>
                <h3 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  04. Integración, Juegos y Misión Final
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Caso organizacional completo, arena de 5 juegos interactivos (Ruleta, Verdadero/Falso, Parejas, ¿Qué harías tú?, Desafío de 10 preguntas) y la Misión Conocimiento evaluada por el instructor.
              </p>
            </div>
          </div>
        </section>

        {/* Calendario Académico */}
        <section id="calendario">
          <CalendarView festiveMode={festiveMode} onRequireAuth={scrollToAccess} />
        </section>

        {/* Portal de Selección de Rol */}
        <section id="acceso-roles" className="space-y-6">
          <div>
            <h2 className="font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Selecciona tu rol de ingreso
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              Elige si ingresarás como aprendiz para desarrollar los laboratorios o como el instructor administrador encargado de revisar la información.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* PANEL 1: APRENDIZ */}
            <div className="rounded-2xl border border-blue-200 bg-white p-6 dark:border-blue-900/70 dark:bg-slate-900 sm:p-8 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-5 dark:border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-medium text-blue-600 dark:text-blue-400">
                      Acceso para estudiantes
                    </p>
                    <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                      Soy Aprendiz
                    </h3>
                  </div>
                </div>

                {apprentices.length > 0 && (
                  <div className="inline-flex rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
                    <button
                      type="button"
                      onClick={() => setApprenticeTab('existente')}
                      className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        apprenticeTab === 'existente'
                          ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                      }`}
                    >
                      Registrados ({apprentices.length})
                    </button>
                    <button
                      type="button"
                      onClick={() => setApprenticeTab('nuevo')}
                      className={`min-h-[36px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                        apprenticeTab === 'nuevo'
                          ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                          : 'text-slate-600 hover:text-slate-900 dark:text-slate-300'
                      }`}
                    >
                      Nuevo aprendiz
                    </button>
                  </div>
                )}
              </div>

              {apprenticeTab === 'existente' && apprentices.length > 0 ? (
                <div className="mt-6 space-y-3">
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Selecciona tu perfil para continuar tus laboratorios sin perder avances:
                  </p>
                  <div className="max-h-72 space-y-2.5 overflow-y-auto pr-1">
                    {apprentices.map((ap) => (
                      <button
                        key={ap.id}
                        type="button"
                        onClick={() => loginApprentice(ap.id)}
                        className="flex w-full items-center justify-between gap-4 rounded-xl border border-slate-200 bg-slate-50 p-4 text-left transition-colors hover:border-blue-500 hover:bg-blue-50/40 dark:border-slate-700 dark:bg-slate-800/60 dark:hover:border-blue-400 dark:hover:bg-blue-950/30"
                      >
                        <div>
                          <p className="font-display text-base font-bold text-slate-900 dark:text-white">
                            {ap.fullName}
                          </p>
                          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            Doc: {ap.documentId} · Ficha: {ap.ficha}
                          </p>
                        </div>
                        <div className="text-right shrink-0">
                          <p className="font-mono text-sm font-bold text-blue-600 tabular-nums dark:text-blue-400">
                            {ap.progress.points} pts
                          </p>
                          <p className="text-xs text-slate-500 dark:text-slate-400">Ingresar →</p>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                <form onSubmit={handleRegisterApprentice} className="mt-6 space-y-4">
                  <p className="text-sm text-slate-600 dark:text-slate-300">
                    Crea tu perfil de aprendiz para guardar tus puntajes, actividades y enviar tus evidencias al instructor.
                  </p>

                  {apprenticeError && (
                    <p className="rounded-lg bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700 dark:bg-red-950/50 dark:text-red-300">
                      {apprenticeError}
                    </p>
                  )}

                  <div>
                    <label
                      htmlFor="ap-name"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Nombre completo
                    </label>
                    <input
                      id="ap-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Ej: Sofía Martínez Gómez"
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="ap-doc"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Número de documento
                      </label>
                      <input
                        id="ap-doc"
                        type="text"
                        required
                        value={documentId}
                        onChange={(e) => setDocumentId(e.target.value)}
                        placeholder="Ej: 1023456789"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="ap-ficha"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Ficha SENA
                      </label>
                      <input
                        id="ap-ficha"
                        type="text"
                        required
                        value={ficha}
                        onChange={(e) => setFicha(e.target.value)}
                        placeholder="Ej: 2847190"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
                  >
                    <UserPlus className="h-4 w-4" />
                    Ingresar como Aprendiz
                  </button>
                </form>
              )}
            </div>

            {/* PANEL 2: INSTRUCTOR (ÚNICO ADMINISTRADOR) */}
            <div className="rounded-2xl border border-emerald-200 bg-white p-6 dark:border-emerald-900/70 dark:bg-slate-900 sm:p-8 lg:col-span-5">
              <div className="flex items-center gap-3 border-b border-slate-100 pb-5 dark:border-slate-800">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-600 text-white">
                  <Shield className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                    Administrador único del sistema
                  </p>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    Soy Instructor
                  </h3>
                </div>
              </div>

              <form onSubmit={handleInstructorSubmit} className="mt-6 space-y-4">
                {!instructor ? (
                  <>
                    <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                      Configura la <strong>única cuenta de administrador</strong> encargada de revisar las entregas, puntajes y evidencias de todos los aprendices.
                    </p>

                    {instructorError && (
                      <p className="rounded-lg bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700 dark:bg-red-950/50 dark:text-red-300">
                        {instructorError}
                      </p>
                    )}

                    <div>
                      <label
                        htmlFor="adm-name"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Nombre del Instructor Administrador
                      </label>
                      <input
                        id="adm-name"
                        type="text"
                        required
                        value={adminName}
                        onChange={(e) => setAdminName(e.target.value)}
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="adm-pin"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Crear clave de acceso del administrador (mínimo 4 caracteres)
                      </label>
                      <input
                        id="adm-pin"
                        type="password"
                        required
                        minLength={4}
                        value={adminPin}
                        onChange={(e) => setAdminPin(e.target.value)}
                        placeholder="••••"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                    >
                      <KeyRound className="h-4 w-4" />
                      Activar Administrador Único e Ingresar
                    </button>
                  </>
                ) : (
                  <>
                    <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/70">
                      <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                        Administrador único registrado
                      </p>
                      <p className="mt-1 font-display text-base font-bold text-slate-900 dark:text-white">
                        {instructor.adminName}
                      </p>
                      <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                        Solo existe un administrador autorizado para revisar la información del grupo.
                      </p>
                    </div>

                    {instructorError && (
                      <p className="rounded-lg bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-700 dark:bg-red-950/50 dark:text-red-300">
                        {instructorError}
                      </p>
                    )}

                    <div>
                      <label
                        htmlFor="adm-login-pin"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                      >
                        Ingresa tu clave de administrador
                      </label>
                      <input
                        id="adm-login-pin"
                        type="password"
                        required
                        value={adminPin}
                        onChange={(e) => setAdminPin(e.target.value)}
                        placeholder="Clave de acceso"
                        className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                      />
                    </div>

                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-emerald-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
                    >
                      <KeyRound className="h-4 w-4" />
                      Ingresar al Panel de Revisión
                    </button>

                    <div className="border-t border-slate-100 pt-3 dark:border-slate-800">
                      {!confirmResetAdmin ? (
                        <button
                          type="button"
                          onClick={() => setConfirmResetAdmin(true)}
                          className="text-xs font-medium text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200"
                        >
                          ¿Necesitas reasignar al administrador en este equipo?
                        </button>
                      ) : (
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="text-slate-600 dark:text-slate-300">
                            ¿Confirmas restablecer la clave de administrador?
                          </span>
                          <div className="flex gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                resetInstructorConfig();
                                setAdminPin('');
                                setConfirmResetAdmin(false);
                              }}
                              className="font-semibold text-red-600 hover:underline dark:text-red-400"
                            >
                              Confirmar
                            </button>
                            <button
                              type="button"
                              onClick={() => setConfirmResetAdmin(false)}
                              className="font-semibold text-slate-600 hover:underline dark:text-slate-300"
                            >
                              Cancelar
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  </>
                )}
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="mt-12 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-3 px-4 py-8 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div>
            <p className="font-semibold text-slate-800 dark:text-slate-200">
              Exploradores del Conocimiento: Ciencia, Investigación y Tecnología
            </p>
            <p className="mt-0.5">
              {SENA_PROGRAM_INFO.centro} · Instructor: {SENA_PROGRAM_INFO.instructor}
            </p>
            {festiveMode && (
              <p className="mt-1 font-medium text-emerald-700 dark:text-emerald-400">
                Edición de Navidad SENA · Felices fiestas y feliz aprendizaje
              </p>
            )}
          </div>
          <p className="max-w-md">{SENA_PROGRAM_INFO.resultadoAprendizaje}</p>
        </div>
      </footer>
    </div>
  );
}
