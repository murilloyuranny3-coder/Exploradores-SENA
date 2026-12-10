import { Award, CheckCircle2, LogOut, Moon, Snowflake, Sun, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  ChristmasSnowfall,
  HolidayLightsBorder,
  HolidayScienceTree,
} from './components/ChristmasDecorations';
import { CalendarView } from './components/CalendarView';
import { FinalMission } from './components/FinalMission';
import { GamesArena } from './components/GamesArena';
import { HomeView } from './components/HomeView';
import { InstructorDashboard } from './components/InstructorDashboard';
import { IntegrationSection } from './components/IntegrationSection';
import { Lab1Science } from './components/Lab1Science';
import { Lab2Research } from './components/Lab2Research';
import { Lab3Technology } from './components/Lab3Technology';
import { LandingPage } from './components/LandingPage';
import { Navbar } from './components/Navbar';
import { ProgressPanel } from './components/ProgressPanel';
import { ProgressProvider, useProgress } from './context/ProgressContext';
import { SENA_PROGRAM_INFO } from './data/curriculumData';
import { SectionId } from './types/learning';

const THEME_STORAGE_KEY = 'sena_exploradores_theme';
const FESTIVE_STORAGE_KEY = 'sena_exploradores_festive';

function AppShell() {
  const [activeSection, setActiveSection] = useState<SectionId>('inicio');
  const [progressOpen, setProgressOpen] = useState(false);
  const [festiveMode, setFestiveMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(FESTIVE_STORAGE_KEY);
      if (saved === 'off') return false;
      return true;
    } catch {
      return true;
    }
  });
  const [isDark, setIsDark] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === 'dark') return true;
      if (saved === 'light') return false;
      return window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false;
    } catch {
      return false;
    }
  });

  const {
    session,
    currentApprentice,
    progress,
    currentLevel,
    markSectionVisited,
    logoutSession,
    latestMotivation,
    clearMotivation,
  } = useProgress();

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors
    }
  }, [isDark]);

  useEffect(() => {
    if (!latestMotivation) return;
    const timer = window.setTimeout(() => clearMotivation(), 5000);
    return () => window.clearTimeout(timer);
  }, [latestMotivation, clearMotivation]);

  const toggleTheme = () => setIsDark((prev) => !prev);
  const toggleFestive = () =>
    setFestiveMode((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(FESTIVE_STORAGE_KEY, next ? 'on' : 'off');
      } catch {
        // Ignore storage errors
      }
      return next;
    });

  const handleNavigate = (section: SectionId) => {
    setActiveSection(section);
    markSectionVisited(section);
  };

  if (!session) {
    return (
      <>
        <ChristmasSnowfall enabled={festiveMode} />
        <LandingPage
          isDark={isDark}
          onToggleTheme={toggleTheme}
          festiveMode={festiveMode}
          onToggleFestive={toggleFestive}
        />
        {latestMotivation && (
          <div
            role="status"
            aria-live="polite"
            className="no-print fixed right-4 bottom-4 z-50 flex max-w-sm items-start gap-3 rounded-xl border border-emerald-200 bg-white p-4 shadow-lg dark:border-emerald-800 dark:bg-slate-900"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
              {latestMotivation}
            </p>
            <button
              type="button"
              onClick={clearMotivation}
              aria-label="Cerrar notificación"
              className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </>
    );
  }

  if (session.role === 'instructor') {
    return (
      <>
        <ChristmasSnowfall enabled={festiveMode} />
        <InstructorDashboard
          isDark={isDark}
          onToggleTheme={toggleTheme}
          festiveMode={festiveMode}
          onToggleFestive={toggleFestive}
        />
        {latestMotivation && (
          <div
            role="status"
            aria-live="polite"
            className="no-print fixed right-4 bottom-4 z-50 flex max-w-sm items-start gap-3 rounded-xl border border-emerald-200 bg-white p-4 shadow-lg dark:border-emerald-800 dark:bg-slate-900"
          >
            <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
            <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
              {latestMotivation}
            </p>
            <button
              type="button"
              onClick={clearMotivation}
              aria-label="Cerrar notificación"
              className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors duration-200 dark:bg-slate-950 dark:text-slate-100">
      <ChristmasSnowfall enabled={festiveMode} />
      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      {/* Compact contextual sub-bar for apprentice identity, level, points, theme & role switch */}
      <div className="no-print border-b border-slate-200 bg-slate-100/70 dark:border-slate-800 dark:bg-slate-900/70">
        <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-3 px-4 py-2 text-xs sm:px-6">
          <div className="flex flex-wrap items-center gap-2 text-slate-600 dark:text-slate-400">
            {currentApprentice && (
              <>
                <span className="font-semibold text-slate-900 dark:text-white">
                  {currentApprentice.fullName}
                </span>
                <span aria-hidden="true">·</span>
              </>
            )}
            <span className="font-medium text-slate-800 dark:text-slate-200">
              {currentLevel.name}
            </span>
            <span aria-hidden="true">·</span>
            <span className="font-mono tabular-nums">{progress.points} pts</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{progress.unlockedBadges.length}/6 insignias</span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={toggleFestive}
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
              onClick={toggleTheme}
              aria-label={isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
              className="inline-flex min-h-[32px] items-center gap-1.5 rounded-md border border-slate-300 bg-white px-2.5 py-1 font-semibold text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
            >
              {isDark ? (
                <Sun className="h-3.5 w-3.5 text-amber-400" />
              ) : (
                <Moon className="h-3.5 w-3.5 text-slate-600" />
              )}
              <span>{isDark ? 'Modo claro' : 'Modo oscuro'}</span>
            </button>

            <button
              type="button"
              onClick={() => setProgressOpen(true)}
              className="inline-flex items-center gap-1.5 font-semibold text-blue-700 hover:underline dark:text-blue-400 whitespace-nowrap"
            >
              <Award className="h-3.5 w-3.5" />
              Ver logros y ruta
            </button>

            <button
              type="button"
              onClick={() => {
                setActiveSection('inicio');
                logoutSession();
              }}
              className="inline-flex items-center gap-1.5 font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white whitespace-nowrap"
            >
              <LogOut className="h-3.5 w-3.5" />
              Cambiar de rol
            </button>
          </div>
        </div>
      </div>

      <HolidayLightsBorder enabled={festiveMode} />

      {/* Main Content */}
      <main className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-12">
        {activeSection === 'inicio' && (
          <HomeView
            onNavigate={handleNavigate}
            onOpenProgress={() => setProgressOpen(true)}
            festiveMode={festiveMode}
          />
        )}
        {activeSection === 'ciencia' && <Lab1Science onNavigate={handleNavigate} />}
        {activeSection === 'investigacion' && <Lab2Research onNavigate={handleNavigate} />}
        {activeSection === 'tecnologia' && <Lab3Technology onNavigate={handleNavigate} />}
        {activeSection === 'integracion' && <IntegrationSection onNavigate={handleNavigate} />}
        {activeSection === 'juegos' && <GamesArena onNavigate={handleNavigate} />}
        {activeSection === 'mision' && <FinalMission />}
        {activeSection === 'calendario' && (
          <CalendarView onNavigate={handleNavigate} festiveMode={festiveMode} />
        )}
      </main>

      {/* Motivation Toast */}
      {latestMotivation && (
        <div
          role="status"
          aria-live="polite"
          className="no-print fixed right-4 bottom-4 z-50 flex max-w-sm items-start gap-3 rounded-xl border border-emerald-200 bg-white p-4 shadow-lg dark:border-emerald-800 dark:bg-slate-900"
        >
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
            {latestMotivation}
          </p>
          <button
            type="button"
            onClick={clearMotivation}
            aria-label="Cerrar notificación"
            className="text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Clean Footer */}
      <footer className="no-print mt-12 border-t border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-4 px-4 py-8 text-xs text-slate-500 dark:text-slate-400 sm:flex-row sm:items-center sm:justify-between sm:px-6">
          <div className="flex items-center gap-4">
            <HolidayScienceTree enabled={festiveMode} />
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
          </div>
          <p className="max-w-md">{SENA_PROGRAM_INFO.resultadoAprendizaje}</p>
        </div>
      </footer>

      <ProgressPanel
        open={progressOpen}
        onClose={() => setProgressOpen(false)}
        onNavigate={handleNavigate}
      />
    </div>
  );
}

export default function App() {
  return (
    <ProgressProvider>
      <AppShell />
    </ProgressProvider>
  );
}
