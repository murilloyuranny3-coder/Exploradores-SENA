import {
  ArrowRight,
  Calendar as CalendarIcon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { FormEvent, useMemo, useState } from 'react';
import { useProgress } from '../context/ProgressContext';
import { CalendarEvent, CalendarEventCategory, SectionId } from '../types/learning';
import { HolidayHollyCorner } from './ChristmasDecorations';

interface CalendarViewProps {
  onNavigate?: (section: SectionId) => void;
  onRequireAuth?: () => void;
  festiveMode?: boolean;
}

const WEEKDAYS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

const MONTH_NAMES = [
  'Enero',
  'Febrero',
  'Marzo',
  'Abril',
  'Mayo',
  'Junio',
  'Julio',
  'Agosto',
  'Septiembre',
  'Octubre',
  'Noviembre',
  'Diciembre',
];

const CATEGORY_META: Record<
  CalendarEventCategory,
  { label: string; dotClass: string; textClass: string }
> = {
  laboratorio: {
    label: 'Laboratorio',
    dotClass: 'bg-blue-600 dark:bg-blue-400',
    textClass: 'text-blue-700 dark:text-blue-300',
  },
  entrega: {
    label: 'Entrega',
    dotClass: 'bg-red-600 dark:bg-red-400',
    textClass: 'text-red-700 dark:text-red-300',
  },
  sesion: {
    label: 'Sesión en vivo',
    dotClass: 'bg-emerald-600 dark:bg-emerald-400',
    textClass: 'text-emerald-700 dark:text-emerald-300',
  },
  recordatorio: {
    label: 'Recordatorio',
    dotClass: 'bg-amber-600 dark:bg-amber-400',
    textClass: 'text-amber-700 dark:text-amber-300',
  },
};

const SECTION_OPTIONS: { id: SectionId; label: string }[] = [
  { id: 'ciencia', label: 'Lab 1: La Ciencia' },
  { id: 'investigacion', label: 'Lab 2: La Investigación' },
  { id: 'tecnologia', label: 'Lab 3: La Tecnología' },
  { id: 'integracion', label: 'Sección 4: Integración' },
  { id: 'juegos', label: 'Sección 5: Juegos' },
  { id: 'mision', label: 'Sección 6: Misión Conocimiento' },
];

function pad2(n: number): string {
  return String(n).padStart(2, '0');
}

function toDateKey(date: Date): string {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}

function formatReadableDate(dateKey: string): string {
  const [y, m, d] = dateKey.split('-').map(Number);
  if (!y || !m || !d) return dateKey;
  const dateObj = new Date(y, m - 1, d);
  const weekdayLong = new Intl.DateTimeFormat('es-CO', { weekday: 'long' }).format(dateObj);
  const capitalized = weekdayLong.charAt(0).toUpperCase() + weekdayLong.slice(1);
  return `${capitalized}, ${d} de ${MONTH_NAMES[m - 1].toLowerCase()} de ${y}`;
}

export function CalendarView({
  onNavigate,
  onRequireAuth,
  festiveMode = false,
}: CalendarViewProps) {
  const {
    session,
    currentApprentice,
    calendarEvents,
    completedEventIds,
    addCalendarEvent,
    deleteCalendarEvent,
    toggleCalendarEventDone,
  } = useProgress();

  const today = useMemo(() => new Date(), []);
  const todayKey = useMemo(() => toDateKey(today), [today]);

  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());
  const [selectedDate, setSelectedDate] = useState(todayKey);
  const [categoryFilter, setCategoryFilter] = useState<'todas' | CalendarEventCategory>('todas');
  const [showForm, setShowForm] = useState(false);

  // New event form state
  const [title, setTitle] = useState('');
  const [eventDate, setEventDate] = useState(todayKey);
  const [eventTime, setEventTime] = useState('09:00');
  const [category, setCategory] = useState<CalendarEventCategory>(
    session?.role === 'instructor' ? 'entrega' : 'recordatorio'
  );
  const [relatedSection, setRelatedSection] = useState<SectionId | ''>('');
  const [description, setDescription] = useState('');

  const filteredEvents = useMemo(() => {
    const list =
      categoryFilter === 'todas'
        ? calendarEvents
        : calendarEvents.filter((ev) => ev.category === categoryFilter);
    return [...list].sort((a, b) =>
      `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`)
    );
  }, [calendarEvents, categoryFilter]);

  const eventsByDate = useMemo(() => {
    const map: Record<string, CalendarEvent[]> = {};
    for (const ev of filteredEvents) {
      if (!map[ev.date]) map[ev.date] = [];
      map[ev.date].push(ev);
    }
    return map;
  }, [filteredEvents]);

  const calendarCells = useMemo(() => {
    const firstOfMonth = new Date(viewYear, viewMonth, 1);
    const startWeekday = (firstOfMonth.getDay() + 6) % 7; // Monday = 0
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const totalCells = startWeekday + daysInMonth > 35 ? 42 : 35;

    const cells: { dateKey: string; dayNumber: number; inCurrentMonth: boolean; month: number }[] = [];
    for (let i = 0; i < totalCells; i++) {
      const cellDate = new Date(viewYear, viewMonth, i - startWeekday + 1);
      cells.push({
        dateKey: toDateKey(cellDate),
        dayNumber: cellDate.getDate(),
        inCurrentMonth: cellDate.getMonth() === viewMonth,
        month: cellDate.getMonth(),
      });
    }
    return cells;
  }, [viewYear, viewMonth]);

  const selectedDayEvents = eventsByDate[selectedDate] ?? [];

  const upcomingEvents = useMemo(() => {
    return filteredEvents.filter((ev) => ev.date >= todayKey).slice(0, 5);
  }, [filteredEvents, todayKey]);

  const handlePrevMonth = () => {
    if (viewMonth === 0) {
      setViewMonth(11);
      setViewYear((y) => y - 1);
    } else {
      setViewMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (viewMonth === 11) {
      setViewMonth(0);
      setViewYear((y) => y + 1);
    } else {
      setViewMonth((m) => m + 1);
    }
  };

  const handleGoToday = () => {
    setViewYear(today.getFullYear());
    setViewMonth(today.getMonth());
    setSelectedDate(todayKey);
    setEventDate(todayKey);
  };

  const openFormForDate = (dateKey: string) => {
    if (!session && onRequireAuth) {
      onRequireAuth();
      return;
    }
    setEventDate(dateKey);
    setShowForm(true);
  };

  const handleCreateEvent = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    addCalendarEvent({
      title: title.trim(),
      date: eventDate,
      time: eventTime || '09:00',
      category,
      description: description.trim() || 'Actividad programada en la plataforma SENA.',
      relatedSection: relatedSection || undefined,
    });
    setSelectedDate(eventDate);
    const [y, m] = eventDate.split('-').map(Number);
    if (y && m) {
      setViewYear(y);
      setViewMonth(m - 1);
    }
    setTitle('');
    setDescription('');
    setRelatedSection('');
    setShowForm(false);
  };

  const canDeleteEvent = (ev: CalendarEvent) => {
    if (session?.role === 'instructor') return ev.scope === 'grupo';
    if (session?.role === 'aprendiz') {
      return ev.scope === 'personal' && ev.ownerId === currentApprentice?.id;
    }
    return false;
  };

  const handleExportIcs = () => {
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Exploradores SENA//Calendario Academico//ES',
    ];
    for (const ev of filteredEvents) {
      const cleanDate = ev.date.replace(/-/g, '');
      const cleanTime = ev.time.replace(/:/g, '') + '00';
      const dtStart = `${cleanDate}T${cleanTime}`;
      lines.push('BEGIN:VEVENT');
      lines.push(`UID:${ev.id}@exploradores-sena`);
      lines.push(`DTSTART:${dtStart}`);
      lines.push(`SUMMARY:${ev.title.replace(/[\r\n]/g, ' ')}`);
      lines.push(`DESCRIPTION:${ev.description.replace(/[\r\n]/g, ' ')}`);
      lines.push('END:VEVENT');
    }
    lines.push('END:VCALENDAR');

    const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `calendario_exploradores_sena_${viewYear}_${pad2(viewMonth + 1)}.ics`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Header Card */}
      <section className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900 sm:p-8">
        <HolidayHollyCorner enabled={festiveMode} className="absolute top-2 right-2" />
        <div className="flex flex-wrap items-end justify-between gap-4 pr-8">
          <div>
            <p className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              Cronograma formativo · SENA Centro de Comercio
            </p>
            <h1 className="mt-1 font-display text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              Calendario de Laboratorios y Entregas
            </h1>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 dark:text-slate-300">
              {session?.role === 'instructor'
                ? 'Programa entregas, sesiones en vivo y hitos oficiales del grupo para todos los aprendices.'
                : session?.role === 'aprendiz'
                  ? 'Consulta las fechas del programa, marca actividades realizadas y guarda tus propios recordatorios de estudio.'
                  : 'Consulta las fechas oficiales del programa SENA. Selecciona tu rol abajo para crear eventos o recordatorios personales.'}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={handleExportIcs}
              disabled={filteredEvents.length === 0}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap"
            >
              <Download className="h-4 w-4" />
              Exportar (.ics)
            </button>

            <button
              type="button"
              onClick={() => openFormForDate(selectedDate)}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white whitespace-nowrap"
            >
              <Plus className="h-4 w-4" />
              {session?.role === 'instructor'
                ? 'Programar evento'
                : session?.role === 'aprendiz'
                  ? 'Nuevo recordatorio'
                  : 'Ingresar para programar'}
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5 dark:border-slate-800">
          <div className="flex flex-wrap gap-1.5 rounded-lg bg-slate-100 p-1 dark:bg-slate-800">
            {[
              { id: 'todas' as const, label: 'Todos' },
              { id: 'laboratorio' as const, label: 'Laboratorios' },
              { id: 'entrega' as const, label: 'Entregas' },
              { id: 'sesion' as const, label: 'Sesiones' },
              { id: 'recordatorio' as const, label: 'Recordatorios' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setCategoryFilter(tab.id)}
                className={`min-h-[34px] rounded-md px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  categoryFilter === tab.id
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-700 dark:text-white'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <p className="font-mono text-xs text-slate-500 tabular-nums dark:text-slate-400">
            {filteredEvents.length} evento{filteredEvents.length === 1 ? '' : 's'} ·{' '}
            {completedEventIds.length} completado{completedEventIds.length === 1 ? '' : 's'}
          </p>
        </div>
      </section>

      {/* Main Split: Monthly Grid + Day Agenda */}
      <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Monthly Grid */}
        <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900 sm:p-6 lg:col-span-7">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <h2 className="font-display text-xl font-bold text-slate-900 tabular-nums dark:text-white">
              {MONTH_NAMES[viewMonth]} {viewYear}
            </h2>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrevMonth}
                aria-label="Mes anterior"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={handleGoToday}
                className="min-h-[36px] rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
              >
                Hoy
              </button>
              <button
                type="button"
                onClick={handleNextMonth}
                aria-label="Mes siguiente"
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Weekday Headers */}
          <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-semibold text-slate-500 dark:text-slate-400">
            {WEEKDAYS.map((day) => (
              <div key={day} className="py-1.5">
                {day}
              </div>
            ))}
          </div>

          {/* Day Cells */}
          <div className="mt-1 grid grid-cols-7 gap-1.5">
            {calendarCells.map((cell) => {
              const dayEvents = eventsByDate[cell.dateKey] ?? [];
              const isToday = cell.dateKey === todayKey;
              const isSelected = cell.dateKey === selectedDate;
              const isChristmasDay =
                festiveMode && cell.month === 11 && cell.dayNumber === 25;

              return (
                <button
                  key={cell.dateKey}
                  type="button"
                  onClick={() => {
                    setSelectedDate(cell.dateKey);
                    setEventDate(cell.dateKey);
                  }}
                  aria-label={`${cell.dayNumber} de ${MONTH_NAMES[cell.month]}, ${dayEvents.length} eventos`}
                  className={`flex min-h-[76px] flex-col justify-between rounded-xl border p-2 text-left transition-colors ${
                    isSelected
                      ? 'border-blue-600 bg-blue-50/70 dark:border-blue-400 dark:bg-blue-950/35'
                      : isToday
                        ? 'border-emerald-500 bg-emerald-50/40 dark:border-emerald-500/70 dark:bg-emerald-950/20'
                        : cell.inCurrentMonth
                          ? 'border-slate-200 bg-white hover:bg-slate-50 dark:border-slate-800 dark:bg-slate-900 dark:hover:bg-slate-800/70'
                          : 'border-slate-100 bg-slate-50/60 text-slate-400 dark:border-slate-800/50 dark:bg-slate-950/40 dark:text-slate-600'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span
                      className={`font-mono text-xs font-semibold tabular-nums ${
                        isToday
                          ? 'text-emerald-700 dark:text-emerald-400'
                          : cell.inCurrentMonth
                            ? 'text-slate-800 dark:text-slate-100'
                            : 'text-slate-400 dark:text-slate-600'
                      }`}
                    >
                      {cell.dayNumber}
                    </span>
                    {isChristmasDay && (
                      <span className="hidden text-[10px] font-semibold text-red-600 dark:text-red-400 sm:inline">
                        Navidad
                      </span>
                    )}
                  </div>

                  {dayEvents.length > 0 && (
                    <div className="mt-1 space-y-1">
                      {dayEvents.slice(0, 2).map((ev) => (
                        <div key={ev.id} className="flex items-center gap-1 overflow-hidden">
                          <span
                            aria-hidden="true"
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                              CATEGORY_META[ev.category].dotClass
                            }`}
                          />
                          <span className="truncate text-[10px] font-medium text-slate-700 dark:text-slate-300">
                            {ev.title}
                          </span>
                        </div>
                      ))}
                      {dayEvents.length > 2 && (
                        <span className="block font-mono text-[10px] text-slate-500 tabular-nums dark:text-slate-400">
                          +{dayEvents.length - 2} más
                        </span>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Selected Day Agenda & Composer */}
        <div className="space-y-6 lg:col-span-5">
          {showForm ? (
            <form
              onSubmit={handleCreateEvent}
              className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900"
            >
              <div className="flex items-center justify-between border-b border-slate-100 pb-4 dark:border-slate-800">
                <h2 className="font-display text-lg font-bold text-slate-900 dark:text-white">
                  {session?.role === 'instructor'
                    ? 'Nuevo evento del grupo'
                    : 'Nuevo recordatorio personal'}
                </h2>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  aria-label="Cerrar formulario"
                  className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 space-y-4">
                <div>
                  <label
                    htmlFor="cal-title"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Título de la actividad
                  </label>
                  <input
                    id="cal-title"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Ej: Revisar guía del método científico"
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="cal-date"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Fecha
                    </label>
                    <input
                      id="cal-date"
                      type="date"
                      required
                      value={eventDate}
                      onChange={(e) => setEventDate(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="cal-time"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Hora
                    </label>
                    <input
                      id="cal-time"
                      type="time"
                      required
                      value={eventTime}
                      onChange={(e) => setEventTime(e.target.value)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 font-mono text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cal-category"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Categoría
                    </label>
                    <select
                      id="cal-category"
                      value={category}
                      onChange={(e) => setCategory(e.target.value as CalendarEventCategory)}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                    >
                      <option value="laboratorio">Laboratorio</option>
                      <option value="entrega">Entrega</option>
                      <option value="sesion">Sesión en vivo</option>
                      <option value="recordatorio">Recordatorio</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="cal-section"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                    >
                      Vincular módulo (opcional)
                    </label>
                    <select
                      id="cal-section"
                      value={relatedSection}
                      onChange={(e) => setRelatedSection(e.target.value as SectionId | '')}
                      className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                    >
                      <option value="">Ninguno</option>
                      {SECTION_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cal-desc"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Notas o instrucciones
                  </label>
                  <textarea
                    id="cal-desc"
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Detalles de la entrega, enlaces o puntos clave para preparar..."
                    className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                  />
                </div>

                <div className="flex items-center justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="min-h-[40px] rounded-lg border border-slate-300 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="min-h-[40px] rounded-lg bg-slate-900 px-5 py-2 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-slate-100 dark:text-slate-900 dark:hover:bg-white"
                  >
                    Guardar en calendario
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-start justify-between gap-3 border-b border-slate-100 pb-4 dark:border-slate-800">
                <div>
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Agenda del día seleccionado
                  </p>
                  <h2 className="mt-0.5 font-display text-lg font-bold text-slate-900 dark:text-white">
                    {formatReadableDate(selectedDate)}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => openFormForDate(selectedDate)}
                  className="inline-flex min-h-[34px] items-center gap-1 rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 whitespace-nowrap"
                >
                  <Plus className="h-3.5 w-3.5" />
                  Agregar
                </button>
              </div>

              {selectedDayEvents.length === 0 ? (
                <div className="py-8 text-center">
                  <CalendarIcon className="mx-auto h-8 w-8 text-slate-300 dark:text-slate-600" />
                  <p className="mt-2 text-sm font-medium text-slate-700 dark:text-slate-300">
                    No hay actividades programadas para este día.
                  </p>
                  <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                    Usa el botón Agregar para registrar una fecha clave o recordatorio.
                  </p>
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  {selectedDayEvents.map((ev) => {
                    const meta = CATEGORY_META[ev.category];
                    const isDone = completedEventIds.includes(ev.id);
                    return (
                      <div
                        key={ev.id}
                        className={`rounded-xl border p-4 transition-colors ${
                          isDone
                            ? 'border-emerald-200 bg-emerald-50/40 dark:border-emerald-900/60 dark:bg-emerald-950/20'
                            : 'border-slate-200 bg-slate-50/60 dark:border-slate-800 dark:bg-slate-800/40'
                        }`}
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex flex-wrap items-center gap-2 text-slate-500 dark:text-slate-400">
                            <span className="font-mono font-semibold text-slate-800 tabular-nums dark:text-slate-200">
                              {ev.time}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className={`font-semibold ${meta.textClass}`}>
                              {meta.label}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span>
                              {ev.scope === 'grupo' ? 'Del grupo' : 'Personal'}
                            </span>
                          </div>

                          {canDeleteEvent(ev) && (
                            <button
                              type="button"
                              onClick={() => deleteCalendarEvent(ev.id)}
                              aria-label={`Eliminar ${ev.title}`}
                              className="text-slate-400 hover:text-red-600 dark:hover:text-red-400"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>

                        <h3
                          className={`mt-1.5 font-display text-base font-bold ${
                            isDone
                              ? 'line-through text-slate-500 dark:text-slate-400'
                              : 'text-slate-900 dark:text-white'
                          }`}
                        >
                          {ev.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                          {ev.description}
                        </p>

                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-slate-200/70 pt-2.5 dark:border-slate-700/70">
                          <button
                            type="button"
                            onClick={() => toggleCalendarEventDone(ev.id)}
                            className={`inline-flex items-center gap-1.5 text-xs font-semibold ${
                              isDone
                                ? 'text-emerald-700 dark:text-emerald-400'
                                : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                            }`}
                          >
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            {isDone ? 'Completado' : 'Marcar completado'}
                          </button>

                          {ev.relatedSection && onNavigate && (
                            <button
                              type="button"
                              onClick={() => onNavigate(ev.relatedSection!)}
                              className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:underline dark:text-blue-400 whitespace-nowrap"
                            >
                              Ir al módulo
                              <ArrowRight className="h-3.5 w-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}

          {/* Upcoming Events Strip */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
            <h2 className="font-display text-base font-bold text-slate-900 dark:text-white">
              Próximas fechas clave
            </h2>
            {upcomingEvents.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                No hay eventos próximos registrados con el filtro actual.
              </p>
            ) : (
              <ul className="mt-3 divide-y divide-slate-100 dark:divide-slate-800">
                {upcomingEvents.map((ev) => (
                  <li key={ev.id}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedDate(ev.date);
                        const [y, m] = ev.date.split('-').map(Number);
                        if (y && m) {
                          setViewYear(y);
                          setViewMonth(m - 1);
                        }
                        setShowForm(false);
                      }}
                      className="flex w-full items-center justify-between gap-3 py-2.5 text-left hover:opacity-80"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-semibold text-slate-800 dark:text-slate-200">
                          {ev.title}
                        </p>
                        <p className="mt-0.5 text-[11px] text-slate-500 dark:text-slate-400">
                          {CATEGORY_META[ev.category].label} ·{' '}
                          {ev.scope === 'grupo' ? 'Grupo' : 'Personal'}
                        </p>
                      </div>
                      <span className="shrink-0 font-mono text-xs font-semibold text-slate-600 tabular-nums dark:text-slate-300">
                        {ev.date.slice(5)} · {ev.time}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
