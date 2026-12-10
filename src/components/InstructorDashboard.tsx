import {
  Award,
  CheckCircle2,
  ClipboardCheck,
  Download,
  Eye,
  FileUp,
  LogOut,
  Menu,
  Moon,
  Search,
  Shield,
  Snowflake,
  Sun,
  Trash2,
  X,
} from 'lucide-react';
import { ChangeEvent, useEffect, useMemo, useRef, useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { BADGES_CATALOG, LEVELS, SENA_PROGRAM_INFO } from '../data/curriculumData';
import { ApprenticeProfile, SectionId } from '../types/learning';
import { CalendarView } from './CalendarView';
import { HolidayHollyCorner, HolidayLightsBorder } from './ChristmasDecorations';
import { FinalMission } from './FinalMission';
import { GamesArena } from './GamesArena';
import { IntegrationSection } from './IntegrationSection';
import { Lab1Science } from './Lab1Science';
import { Lab2Research } from './Lab2Research';
import { Lab3Technology } from './Lab3Technology';
import { SenaLogo } from './SenaLogo';

interface InstructorDashboardProps {
  isDark: boolean;
  onToggleTheme: () => void;
  festiveMode: boolean;
  onToggleFestive: () => void;
}

type StatusFilter = 'todos' | 'mision_completa' | 'pendiente_revision' | 'aprobado';

export function InstructorDashboard({
  isDark,
  onToggleTheme,
  festiveMode,
  onToggleFestive,
}: InstructorDashboardProps) {
  const {
    apprentices,
    instructor,
    logoutSession,
    saveInstructorReview,
    importApprenticeProfile,
    deleteApprentice,
  } = useProgress();

  const [viewMode, setViewMode] = useState<'revision' | 'calendario' | 'preview'>('revision');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [previewSection, setPreviewSection] = useState<SectionId>('ciencia');
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('todos');
  const [selectedId, setSelectedId] = useState<string | null>(
    apprentices[0]?.id ?? null
  );

  const [reviewStatus, setReviewStatus] = useState<'pendiente' | 'aprobado' | 'observaciones'>(
    apprentices[0]?.instructorReview.status ?? 'pendiente'
  );
  const [reviewFeedback, setReviewFeedback] = useState(
    apprentices[0]?.instructorReview.feedback ?? ''
  );
  const [importMessage, setImportMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const filteredApprentices = useMemo(() => {
    return apprentices.filter((ap) => {
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        ap.fullName.toLowerCase().includes(q) ||
        ap.documentId.toLowerCase().includes(q) ||
        ap.ficha.toLowerCase().includes(q);

      if (!matchesQuery) return false;
      if (statusFilter === 'mision_completa') return ap.progress.mission.stage3Completed;
      if (statusFilter === 'pendiente_revision') return ap.instructorReview.status === 'pendiente';
      if (statusFilter === 'aprobado') return ap.instructorReview.status === 'aprobado';
      return true;
    });
  }, [apprentices, searchQuery, statusFilter]);

  const selectedApprentice: ApprenticeProfile | null =
    apprentices.find((a) => a.id === selectedId) ?? filteredApprentices[0] ?? null;

  useEffect(() => {
    if (selectedApprentice) {
      setReviewStatus(selectedApprentice.instructorReview.status);
      setReviewFeedback(selectedApprentice.instructorReview.feedback);
    }
  }, [selectedApprentice?.id]);

  const handleSelectApprentice = (ap: ApprenticeProfile) => {
    setSelectedId(ap.id);
    setReviewStatus(ap.instructorReview.status);
    setReviewFeedback(ap.instructorReview.feedback);
  };

  const completedMissions = apprentices.filter(
    (a) => a.progress.mission.stage3Completed
  ).length;
  const createdInventions = apprentices.filter((a) => Boolean(a.progress.lab3Invention)).length;
  const quizScores = apprentices
    .map((a) => a.progress.quizBestScore)
    .filter((s): s is number => s !== null);
  const avgQuiz =
    quizScores.length > 0
      ? (quizScores.reduce((acc, v) => acc + v, 0) / quizScores.length).toFixed(1)
      : '0.0';

  const getLevelName = (pts: number) =>
    [...LEVELS].reverse().find((l) => pts >= l.minPoints)?.name ?? LEVELS[0].name;

  const handleImportFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const text = await file.text();
    const res = importApprenticeProfile(text);
    setImportMessage(res.message);
    e.target.value = '';
  };

  const handleExportCsv = () => {
    const headers = [
      'Nombre',
      'Documento',
      'Ficha',
      'Puntaje',
      'Nivel',
      'Insignias',
      'Desafio_Final_10',
      'Lab1_Cientifico',
      'Lab2_Detective',
      'Lab3_Invento',
      'Integracion',
      'Mision_Completa',
      'Estado_Revision',
      'Observaciones_Instructor',
    ];
    const rows = apprentices.map((ap) => [
      `"${ap.fullName.replace(/"/g, '""')}"`,
      `"${ap.documentId}"`,
      `"${ap.ficha}"`,
      ap.progress.points,
      `"${getLevelName(ap.progress.points)}"`,
      ap.progress.unlockedBadges.length,
      ap.progress.quizBestScore ?? 'Sin presentar',
      ap.progress.lab1Completed ? 'Si' : 'No',
      ap.progress.lab2Completed ? 'Si' : 'No',
      ap.progress.lab3Invention ? `"${ap.progress.lab3Invention.name.replace(/"/g, '""')}"` : 'No',
      ap.progress.integrationCompleted ? 'Si' : 'No',
      ap.progress.mission.stage3Completed ? 'Si' : 'No',
      ap.instructorReview.status,
      `"${ap.instructorReview.feedback.replace(/"/g, '""')}"`,
    ]);
    const csv = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `reporte_aprendices_sena_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      {/* Clean 3-zone Top Bar */}
      <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur-sm dark:border-slate-800 dark:bg-slate-900/95">
        <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-4 px-4 sm:gap-6 sm:px-6">
          <span className="inline-flex items-center gap-2 font-display text-base font-bold tracking-tight text-slate-900 dark:text-white whitespace-nowrap shrink-0 sm:text-lg">
            <SenaLogo className="h-7 w-7 shrink-0" />
            <span>Exploradores SENA</span>
          </span>

          <nav aria-label="Navegación de instructor" className="hidden md:flex items-center gap-6">
            <button
              type="button"
              onClick={() => setViewMode('revision')}
              className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'revision'
                  ? 'text-slate-900 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Revisión de aprendices
              {viewMode === 'revision' && (
                <span className="absolute inset-x-0 -bottom-[1px] h-0.5 bg-slate-900 dark:bg-white" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setViewMode('calendario')}
              className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'calendario'
                  ? 'text-slate-900 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Calendario
              {viewMode === 'calendario' && (
                <span className="absolute inset-x-0 -bottom-[1px] h-0.5 bg-slate-900 dark:bg-white" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setViewMode('preview')}
              className={`relative py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'preview'
                  ? 'text-slate-900 dark:text-white'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
              }`}
            >
              Explorar módulos
              {viewMode === 'preview' && (
                <span className="absolute inset-x-0 -bottom-[1px] h-0.5 bg-slate-900 dark:bg-white" />
              )}
            </button>
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={logoutSession}
              className="inline-flex min-h-[38px] sm:min-h-[40px] items-center gap-1.5 rounded-lg bg-slate-900 px-3 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white sm:px-4 sm:text-sm whitespace-nowrap shrink-0"
            >
              <LogOut className="h-4 w-4" />
              Salir
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 md:hidden"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-slate-200 bg-white px-4 py-3 dark:border-slate-800 dark:bg-slate-900 md:hidden">
            <nav aria-label="Menú móvil de instructor" className="flex flex-col gap-1">
              {[
                { id: 'revision' as const, label: 'Revisión de aprendices' },
                { id: 'calendario' as const, label: 'Calendario' },
                { id: 'preview' as const, label: 'Explorar módulos' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setViewMode(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`flex min-h-[42px] items-center rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors ${
                    viewMode === item.id
                      ? 'bg-slate-100 font-semibold text-slate-900 dark:bg-slate-800 dark:text-white'
                      : 'text-slate-700 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-800/60'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>
        )}
      </header>

      {/* Sub-bar */}
      <div className="border-b border-slate-200 bg-slate-100/70 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6">
          <div className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
            <Shield className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
            <span className="font-semibold">Administrador único:</span>
            <span>{instructor?.adminName}</span>
            <span aria-hidden="true">·</span>
            <span>{SENA_PROGRAM_INFO.centro}</span>
          </div>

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

      <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10">
        {viewMode === 'calendario' ? (
          <CalendarView
            festiveMode={festiveMode}
            onNavigate={(sec) => {
              if (sec === 'calendario') return;
              if (sec === 'inicio') {
                setViewMode('revision');
                return;
              }
              setPreviewSection(sec);
              setViewMode('preview');
            }}
          />
        ) : viewMode === 'preview' ? (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center gap-2 text-sm font-medium text-slate-700 dark:text-slate-200">
                <Eye className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                <span>Vista previa del instructor:</span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'ciencia' as SectionId, label: 'Lab 1: Ciencia' },
                  { id: 'investigacion' as SectionId, label: 'Lab 2: Investigación' },
                  { id: 'tecnologia' as SectionId, label: 'Lab 3: Tecnología' },
                  { id: 'integracion' as SectionId, label: 'Integración' },
                  { id: 'juegos' as SectionId, label: 'Juegos' },
                  { id: 'mision' as SectionId, label: 'Misión Final' },
                ].map((sec) => (
                  <button
                    key={sec.id}
                    type="button"
                    onClick={() => setPreviewSection(sec.id)}
                    className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      previewSection === sec.id
                        ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {sec.label}
                  </button>
                ))}
              </div>
            </div>

            {previewSection === 'ciencia' && <Lab1Science onNavigate={setPreviewSection} />}
            {previewSection === 'investigacion' && <Lab2Research onNavigate={setPreviewSection} />}
            {previewSection === 'tecnologia' && <Lab3Technology onNavigate={setPreviewSection} />}
            {previewSection === 'integracion' && (
              <IntegrationSection onNavigate={setPreviewSection} />
            )}
            {previewSection === 'juegos' && <GamesArena onNavigate={setPreviewSection} />}
            {previewSection === 'mision' && <FinalMission />}
          </div>
        ) : (
          <div className="space-y-8">
            {/* Title + Actions */}
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div className="flex items-center gap-2">
                <HolidayHollyCorner enabled={festiveMode} className="h-10 w-10 shrink-0" />
                <div>
                  <h1 className="font-display text-3xl font-bold text-slate-900 dark:text-white">
                    Panel de Revisión del Instructor
                  </h1>
                  <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
                    Centraliza el seguimiento, puntajes, fichas creativas y retroalimentación de todos los aprendices.
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json"
                  onChange={handleImportFile}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
                >
                  <FileUp className="h-4 w-4" />
                  Importar entrega (.json)
                </button>

                <button
                  type="button"
                  disabled={apprentices.length === 0}
                  onClick={handleExportCsv}
                  className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-xs font-semibold text-white hover:bg-emerald-700 disabled:opacity-50 whitespace-nowrap"
                >
                  <Download className="h-4 w-4" />
                  Exportar reporte (.csv)
                </button>
              </div>
            </div>

            {importMessage && (
              <div className="rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-sm text-blue-900 dark:border-blue-800 dark:bg-blue-950/40 dark:text-blue-200">
                {importMessage}
              </div>
            )}

            {/* KPI Strip */}
            <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Total de aprendices
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                  {apprentices.length}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Misiones completadas
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                  {completedMissions} / {apprentices.length}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Fichas tecnológicas creadas
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                  {createdInventions}
                </p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  Promedio Desafío Final
                </p>
                <p className="mt-1 font-mono text-2xl font-bold text-slate-900 tabular-nums dark:text-white">
                  {avgQuiz} / 10
                </p>
              </div>
            </section>

            {/* Filter & Search Bar */}
            <section className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-slate-900 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 max-w-md">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar por nombre, documento o ficha..."
                  className="w-full rounded-lg border border-slate-300 bg-white py-2 pr-3 pl-9 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                />
              </div>

              <div className="flex flex-wrap gap-1.5">
                {[
                  { id: 'todos' as StatusFilter, label: 'Todos' },
                  { id: 'mision_completa' as StatusFilter, label: 'Misión completa' },
                  { id: 'pendiente_revision' as StatusFilter, label: 'Pendientes' },
                  { id: 'aprobado' as StatusFilter, label: 'Aprobados' },
                ].map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setStatusFilter(f.id)}
                    className={`min-h-[36px] rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                      statusFilter === f.id
                        ? 'bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>
            </section>

            {/* Empty State vs Master-Detail Review */}
            {apprentices.length === 0 ? (
              <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center dark:border-slate-800 dark:bg-slate-900">
                <ClipboardCheck className="mx-auto h-10 w-10 text-slate-400" />
                <h2 className="mt-3 font-display text-xl font-bold text-slate-900 dark:text-white">
                  Aún no hay aprendices registrados en este equipo
                </h2>
                <p className="mx-auto mt-2 max-w-lg text-sm text-slate-600 dark:text-slate-400">
                  Cuando los aprendices ingresen desde la pantalla inicial con su rol, sus avances aparecerán aquí automáticamente. También puedes importar archivos de evidencia (.json) enviados por tus aprendices.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700"
                  >
                    <FileUp className="h-4 w-4" />
                    Importar entrega (.json)
                  </button>
                  <button
                    type="button"
                    onClick={logoutSession}
                    className="inline-flex min-h-[42px] items-center rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200"
                  >
                    Volver al selector de roles
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
                {/* Apprentices List */}
                <div className="rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900 lg:col-span-5">
                  <div className="border-b border-slate-200 px-5 py-4 dark:border-slate-800">
                    <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
                      Lista de aprendices ({filteredApprentices.length})
                    </h2>
                  </div>

                  {filteredApprentices.length === 0 ? (
                    <p className="p-6 text-sm text-slate-500 dark:text-slate-400">
                      No hay coincidencias con el filtro actual.
                    </p>
                  ) : (
                    <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                      {filteredApprentices.map((ap) => {
                        const isSelected = selectedApprentice?.id === ap.id;
                        return (
                          <li key={ap.id}>
                            <button
                              type="button"
                              onClick={() => handleSelectApprentice(ap)}
                              className={`flex w-full items-center justify-between gap-3 px-5 py-4 text-left transition-colors ${
                                isSelected
                                  ? 'bg-emerald-50/70 dark:bg-emerald-950/30'
                                  : 'hover:bg-slate-50 dark:hover:bg-slate-800/50'
                              }`}
                            >
                              <div className="min-w-0">
                                <p className="truncate font-display text-sm font-bold text-slate-900 dark:text-white">
                                  {ap.fullName}
                                </p>
                                <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                                  Ficha {ap.ficha} · Doc {ap.documentId}
                                </p>
                                <p className="mt-1 text-xs font-medium text-slate-600 dark:text-slate-300">
                                  Revisión:{' '}
                                  {ap.instructorReview.status === 'aprobado'
                                    ? 'Aprobado'
                                    : ap.instructorReview.status === 'observaciones'
                                      ? 'Con observaciones'
                                      : 'Pendiente'}
                                </p>
                              </div>
                              <div className="text-right shrink-0">
                                <p className="font-mono text-sm font-bold text-slate-900 tabular-nums dark:text-white">
                                  {ap.progress.points} pts
                                </p>
                                <p className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
                                  {ap.progress.unlockedBadges.length}/6 ins.
                                </p>
                              </div>
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  )}
                </div>

                {/* Selected Apprentice Dossier */}
                <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 lg:col-span-7">
                  {selectedApprentice ? (
                    <div className="space-y-6">
                      <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
                        <div>
                          <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
                            Ficha {selectedApprentice.ficha} · Doc {selectedApprentice.documentId}
                          </p>
                          <h2 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white">
                            {selectedApprentice.fullName}
                          </h2>
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            Nivel: {getLevelName(selectedApprentice.progress.points)} · Puntaje:{' '}
                            <span className="font-mono font-semibold tabular-nums">
                              {selectedApprentice.progress.points} pts
                            </span>
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => deleteApprentice(selectedApprentice.id)}
                          className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50 dark:border-red-900 dark:text-red-400 dark:hover:bg-red-950/40"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Eliminar registro
                        </button>
                      </div>

                      {/* Checklist & Badges */}
                      <div className="grid grid-cols-2 gap-3 text-xs sm:grid-cols-3">
                        {[
                          { label: 'Lab 1: Científico', ok: selectedApprentice.progress.lab1Completed },
                          { label: 'Lab 2: Detective', ok: selectedApprentice.progress.lab2Completed },
                          { label: 'Lab 3: Invento', ok: Boolean(selectedApprentice.progress.lab3Invention) },
                          { label: 'Sección 4: Caso', ok: selectedApprentice.progress.integrationCompleted },
                          {
                            label: `Desafío Final (${selectedApprentice.progress.quizBestScore ?? '-'}/10)`,
                            ok: selectedApprentice.progress.quizBestScore !== null,
                          },
                          {
                            label: 'Misión Conocimiento',
                            ok: selectedApprentice.progress.mission.stage3Completed,
                          },
                        ].map((item) => (
                          <div
                            key={item.label}
                            className={`flex items-center gap-2 rounded-lg p-3 ${
                              item.ok
                                ? 'bg-emerald-50 text-emerald-950 dark:bg-emerald-950/40 dark:text-emerald-200'
                                : 'bg-slate-50 text-slate-600 dark:bg-slate-800/60 dark:text-slate-400'
                            }`}
                          >
                            <CheckCircle2
                              className={`h-4 w-4 shrink-0 ${
                                item.ok ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400'
                              }`}
                            />
                            <span className="font-medium">{item.label}</span>
                          </div>
                        ))}
                      </div>

                      {/* Badges earned */}
                      <div className="rounded-xl bg-slate-50 p-4 dark:bg-slate-800/60">
                        <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                          Insignias obtenidas ({selectedApprentice.progress.unlockedBadges.length}/6)
                        </p>
                        <div className="mt-2 flex flex-wrap gap-2 text-xs">
                          {selectedApprentice.progress.unlockedBadges.length === 0 ? (
                            <span className="text-slate-500 dark:text-slate-400">
                              Aún sin insignias desbloqueadas.
                            </span>
                          ) : (
                            selectedApprentice.progress.unlockedBadges.map((bId) => {
                              const badge = BADGES_CATALOG.find((b) => b.id === bId);
                              return (
                                <span
                                  key={bId}
                                  className="inline-flex items-center gap-1 font-semibold text-emerald-700 dark:text-emerald-400"
                                >
                                  <Award className="h-3.5 w-3.5" />
                                  {badge?.title}
                                </span>
                              );
                            })
                          )}
                        </div>
                      </div>

                      {/* Lab 2 Detective Evidence */}
                      <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                        <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                          Evidencia Lab 2: Detectives de la información
                        </h3>
                        {selectedApprentice.progress.detectiveCase.submitted ? (
                          <div className="mt-2 space-y-1 text-xs text-slate-700 dark:text-slate-300">
                            <p>
                              <strong>Ambiente elegido:</strong>{' '}
                              {selectedApprentice.progress.detectiveCase.selectedEnvironment === 'campo'
                                ? 'Investigación de campo'
                                : 'Investigación de laboratorio'}
                            </p>
                            <p>
                              <strong>Argumentación del aprendiz:</strong>{' '}
                              {selectedApprentice.progress.detectiveCase.reasoning}
                            </p>
                          </div>
                        ) : (
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            Actividad aún no enviada por el aprendiz.
                          </p>
                        )}
                      </div>

                      {/* Lab 3 Creative Invention Card */}
                      <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                        <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                          Evidencia Lab 3: Ficha creativa tecnológica
                        </h3>
                        {selectedApprentice.progress.lab3Invention ? (
                          <div className="mt-2 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                            <p>
                              <strong>Invento:</strong> {selectedApprentice.progress.lab3Invention.name}
                            </p>
                            <p>
                              <strong>Problema:</strong> {selectedApprentice.progress.lab3Invention.problem}
                            </p>
                            <p>
                              <strong>Materiales:</strong> {selectedApprentice.progress.lab3Invention.materials}
                            </p>
                            <p>
                              <strong>Funcionamiento:</strong>{' '}
                              {selectedApprentice.progress.lab3Invention.howItWorks}
                            </p>
                            <p>
                              <strong>Beneficio ambiental:</strong>{' '}
                              {selectedApprentice.progress.lab3Invention.environmentalBenefit}
                            </p>
                          </div>
                        ) : (
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            El aprendiz aún no ha creado su ficha tecnológica.
                          </p>
                        )}
                      </div>

                      {/* Section 6 Mission Evidence */}
                      <div className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
                        <h3 className="font-display text-sm font-bold text-slate-900 dark:text-white">
                          Evidencia Sección 6: Misión Conocimiento
                        </h3>
                        {selectedApprentice.progress.mission.stage2Question ||
                        selectedApprentice.progress.mission.stage3Proposal ? (
                          <div className="mt-2 space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
                            <p>
                              <strong>Pregunta de investigación (Etapa 2):</strong>{' '}
                              {selectedApprentice.progress.mission.stage2Question || 'Pendiente'}
                            </p>
                            <p>
                              <strong>Propuesta tecnológica (Etapa 3):</strong>{' '}
                              {selectedApprentice.progress.mission.stage3Proposal || 'Pendiente'}
                            </p>
                          </div>
                        ) : (
                          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                            El aprendiz aún no ha completado las etapas de la misión final.
                          </p>
                        )}
                      </div>

                      {/* Instructor Evaluation Form */}
                      <div className="rounded-xl border border-emerald-200 bg-emerald-50/40 p-5 dark:border-emerald-900/70 dark:bg-emerald-950/20">
                        <h3 className="font-display text-base font-bold text-slate-900 dark:text-white">
                          Calificación y retroalimentación del Administrador Único
                        </h3>

                        <div className="mt-3 flex flex-wrap gap-2">
                          {[
                            { id: 'pendiente' as const, label: 'Pendiente' },
                            { id: 'aprobado' as const, label: 'Aprobado' },
                            { id: 'observaciones' as const, label: 'Con observaciones' },
                          ].map((st) => (
                            <button
                              key={st.id}
                              type="button"
                              onClick={() => setReviewStatus(st.id)}
                              className={`min-h-[36px] rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                                reviewStatus === st.id
                                  ? 'bg-emerald-600 text-white'
                                  : 'border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                              }`}
                            >
                              {st.label}
                            </button>
                          ))}
                        </div>

                        <textarea
                          rows={3}
                          value={reviewFeedback}
                          onChange={(e) => setReviewFeedback(e.target.value)}
                          placeholder="Escribe observaciones pedagógicas para este aprendiz..."
                          className="mt-3 w-full rounded-xl border border-slate-300 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-600 focus:outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100"
                        />

                        <button
                          type="button"
                          onClick={() =>
                            saveInstructorReview(selectedApprentice.id, {
                              status: reviewStatus,
                              feedback: reviewFeedback,
                            })
                          }
                          className="mt-3 inline-flex min-h-[40px] items-center rounded-lg bg-emerald-600 px-5 py-2 text-xs font-semibold text-white hover:bg-emerald-700"
                        >
                          Guardar revisión del aprendiz
                        </button>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-slate-500 dark:text-slate-400">
                      Selecciona un aprendiz de la lista para revisar sus entregas.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
