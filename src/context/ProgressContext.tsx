import React, { createContext, useContext, useEffect, useState } from 'react';
import { BADGES_CATALOG, LEVELS } from '../data/curriculumData';
import {
  ActiveSession,
  ApprenticeProfile,
  BadgeId,
  CalendarEvent,
  DetectiveCaseState,
  InstructorConfig,
  InstructorReview,
  LearningProgressState,
  MissionProgress,
  SectionId,
  TechInventionCard,
} from '../types/learning';

const REGISTRY_KEY = 'sena_exploradores_registry_v2';

export function createEmptyProgress(studentName = ''): LearningProgressState {
  return {
    points: 0,
    completedActivities: [],
    unlockedBadges: [],
    visitedSections: ['inicio'],
    lab1Completed: false,
    lab2Completed: false,
    lab3Invention: null,
    detectiveCase: {
      selectedEnvironment: null,
      reasoning: '',
      knowledgeMatches: {},
      submitted: false,
    },
    integrationCompleted: false,
    quizBestScore: null,
    mission: {
      studentName,
      stage1Completed: false,
      stage1Choice: null,
      stage2Completed: false,
      stage2Choice: null,
      stage2Question: '',
      stage3Completed: false,
      stage3Choice: null,
      stage3Proposal: '',
    },
  };
}

const DEFAULT_CALENDAR_EVENTS: CalendarEvent[] = [
  {
    id: 'cal_sena_1',
    title: 'Apertura Lab 1: La Ciencia y el Método Científico',
    date: '2026-12-09',
    time: '08:00',
    category: 'laboratorio',
    description:
      'Exploración de ramas científicas, historia de la ciencia y actividad práctica "Conviértete en científico".',
    relatedSection: 'ciencia',
    scope: 'grupo',
    createdBy: 'Instructor SENA',
  },
  {
    id: 'cal_sena_2',
    title: 'Sesión guiada: Detectives de la Información (Lab 2)',
    date: '2026-12-11',
    time: '14:00',
    category: 'sesion',
    description:
      'Análisis de formas de conocimiento, observación y criterios para investigación de campo o laboratorio.',
    relatedSection: 'investigacion',
    scope: 'grupo',
    createdBy: 'Instructor SENA',
  },
  {
    id: 'cal_sena_3',
    title: 'Entrega: Ficha creativa de solución tecnológica (Lab 3)',
    date: '2026-12-15',
    time: '23:59',
    category: 'entrega',
    description:
      'Diseña y guarda tu propuesta tecnológica ambiental en el Laboratorio 3.',
    relatedSection: 'tecnologia',
    scope: 'grupo',
    createdBy: 'Instructor SENA',
  },
  {
    id: 'cal_sena_4',
    title: 'Taller de Integración Organizacional y Arena de Juegos',
    date: '2026-12-18',
    time: '10:00',
    category: 'laboratorio',
    description:
      'Resolución del caso empresarial y Desafío Final de 10 preguntas sobre los tres laboratorios.',
    relatedSection: 'juegos',
    scope: 'grupo',
    createdBy: 'Instructor SENA',
  },
  {
    id: 'cal_sena_5',
    title: 'Cierre Misión Conocimiento y Revisión del Instructor',
    date: '2026-12-22',
    time: '18:00',
    category: 'entrega',
    description:
      'Última fecha recomendada para completar las 3 etapas de Misión Conocimiento y exportar tu evidencia (.json).',
    relatedSection: 'mision',
    scope: 'grupo',
    createdBy: 'Instructor SENA',
  },
];

interface RegistryState {
  apprentices: ApprenticeProfile[];
  instructor: InstructorConfig | null;
  activeSession: ActiveSession;
  calendarEvents: CalendarEvent[];
  completedCalendarEventIds: Record<string, string[]>;
}

const DEFAULT_REGISTRY: RegistryState = {
  apprentices: [],
  instructor: null,
  activeSession: null,
  calendarEvents: DEFAULT_CALENDAR_EVENTS,
  completedCalendarEventIds: {},
};

interface ProgressContextValue {
  session: ActiveSession;
  apprentices: ApprenticeProfile[];
  currentApprentice: ApprenticeProfile | null;
  instructor: InstructorConfig | null;
  progress: LearningProgressState;
  currentLevel: (typeof LEVELS)[number];
  nextLevel: (typeof LEVELS)[number] | null;
  registerApprentice: (fullName: string, documentId: string, ficha: string) => { ok: boolean; error?: string };
  loginApprentice: (apprenticeId: string) => void;
  setupSingleInstructor: (adminName: string, adminPin: string) => { ok: boolean; error?: string };
  loginInstructor: (adminPin: string) => { ok: boolean; error?: string };
  resetInstructorConfig: () => void;
  logoutSession: () => void;
  markSectionVisited: (section: SectionId) => void;
  awardActivity: (activityId: string, points: number, badge?: BadgeId) => void;
  saveLab3Invention: (card: TechInventionCard) => void;
  saveDetectiveCase: (data: DetectiveCaseState, allCorrect: boolean) => void;
  saveQuizScore: (score: number, total: number) => void;
  updateMission: (patch: Partial<MissionProgress>, completeMission?: boolean) => void;
  saveInstructorReview: (apprenticeId: string, review: Omit<InstructorReview, 'reviewedAt'>) => void;
  importApprenticeProfile: (rawJson: string) => { ok: boolean; message: string };
  deleteApprentice: (apprenticeId: string) => void;
  calendarEvents: CalendarEvent[];
  completedEventIds: string[];
  addCalendarEvent: (event: Omit<CalendarEvent, 'id' | 'scope' | 'ownerId' | 'createdBy'>) => void;
  deleteCalendarEvent: (eventId: string) => void;
  toggleCalendarEventDone: (eventId: string) => void;
  resetProgress: () => void;
  latestMotivation: string | null;
  clearMotivation: () => void;
}

const ProgressContext = createContext<ProgressContextValue | undefined>(undefined);

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [registry, setRegistry] = useState<RegistryState>(() => {
    try {
      const raw = localStorage.getItem(REGISTRY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        return {
          ...DEFAULT_REGISTRY,
          ...parsed,
          calendarEvents:
            Array.isArray(parsed.calendarEvents) && parsed.calendarEvents.length > 0
              ? parsed.calendarEvents
              : DEFAULT_CALENDAR_EVENTS,
          completedCalendarEventIds: parsed.completedCalendarEventIds || {},
        };
      }
    } catch {
      // Fallback to default state
    }
    return DEFAULT_REGISTRY;
  });

  const [latestMotivation, setLatestMotivation] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(REGISTRY_KEY, JSON.stringify(registry));
    } catch {
      // Ignore storage quota errors
    }
  }, [registry]);

  const currentApprentice =
    registry.activeSession?.role === 'aprendiz'
      ? registry.apprentices.find(
          (a) =>
            registry.activeSession?.role === 'aprendiz' &&
            a.id === registry.activeSession.apprenticeId
        ) ?? null
      : null;

  const progress = currentApprentice?.progress ?? createEmptyProgress();

  const currentLevel =
    [...LEVELS].reverse().find((lvl) => progress.points >= lvl.minPoints) || LEVELS[0];
  const currentIndex = LEVELS.findIndex((lvl) => lvl.name === currentLevel.name);
  const nextLevel = currentIndex < LEVELS.length - 1 ? LEVELS[currentIndex + 1] : null;

  const updateCurrentApprenticeProgress = (
    updater: (prev: LearningProgressState) => LearningProgressState
  ) => {
    setRegistry((prev) => {
      if (prev.activeSession?.role !== 'aprendiz') return prev;
      const targetId = prev.activeSession.apprenticeId;
      return {
        ...prev,
        apprentices: prev.apprentices.map((ap) =>
          ap.id === targetId
            ? {
                ...ap,
                lastActiveAt: new Date().toISOString(),
                progress: updater(ap.progress),
              }
            : ap
        ),
      };
    });
  };

  const registerApprentice = (fullName: string, documentId: string, ficha: string) => {
    const cleanName = fullName.trim();
    const cleanDoc = documentId.trim();
    const cleanFicha = ficha.trim();

    if (cleanName.length < 3 || cleanDoc.length < 4 || cleanFicha.length < 3) {
      return {
        ok: false,
        error: 'Completa tu nombre completo, documento y número de ficha SENA.',
      };
    }

    const existing = registry.apprentices.find(
      (a) => a.documentId.toLowerCase() === cleanDoc.toLowerCase()
    );
    if (existing) {
      setRegistry((prev) => ({
        ...prev,
        activeSession: { role: 'aprendiz', apprenticeId: existing.id },
      }));
      setLatestMotivation(`Bienvenido de nuevo, ${existing.fullName}.`);
      return { ok: true };
    }

    const newProfile: ApprenticeProfile = {
      id: `ap_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      fullName: cleanName,
      documentId: cleanDoc,
      ficha: cleanFicha,
      createdAt: new Date().toISOString(),
      lastActiveAt: new Date().toISOString(),
      progress: createEmptyProgress(cleanName),
      instructorReview: {
        status: 'pendiente',
        feedback: '',
        reviewedAt: '',
      },
    };

    setRegistry((prev) => ({
      ...prev,
      apprentices: [newProfile, ...prev.apprentices],
      activeSession: { role: 'aprendiz', apprenticeId: newProfile.id },
    }));
    setLatestMotivation(`Perfil de aprendiz creado: ${cleanName}.`);
    return { ok: true };
  };

  const loginApprentice = (apprenticeId: string) => {
    const target = registry.apprentices.find((a) => a.id === apprenticeId);
    if (!target) return;
    setRegistry((prev) => ({
      ...prev,
      activeSession: { role: 'aprendiz', apprenticeId },
    }));
    setLatestMotivation(`Sesión iniciada como aprendiz: ${target.fullName}.`);
  };

  const setupSingleInstructor = (adminName: string, adminPin: string) => {
    if (registry.instructor) {
      return {
        ok: false,
        error: 'Ya existe un único administrador configurado en el sistema.',
      };
    }
    const cleanName = adminName.trim();
    const cleanPin = adminPin.trim();
    if (cleanName.length < 3) {
      return { ok: false, error: 'Ingresa el nombre del instructor administrador.' };
    }
    if (cleanPin.length < 4) {
      return { ok: false, error: 'La clave de acceso debe tener al menos 4 caracteres.' };
    }

    const config: InstructorConfig = {
      adminName: cleanName,
      adminPin: cleanPin,
      configuredAt: new Date().toISOString(),
    };

    setRegistry((prev) => ({
      ...prev,
      instructor: config,
      activeSession: { role: 'instructor' },
    }));
    setLatestMotivation(`Administrador único configurado: ${cleanName}.`);
    return { ok: true };
  };

  const loginInstructor = (adminPin: string) => {
    if (!registry.instructor) {
      return { ok: false, error: 'No hay administrador configurado aún.' };
    }
    if (adminPin.trim() !== registry.instructor.adminPin) {
      return { ok: false, error: 'Clave de acceso incorrecta.' };
    }
    setRegistry((prev) => ({
      ...prev,
      activeSession: { role: 'instructor' },
    }));
    setLatestMotivation(`Sesión de instructor iniciada: ${registry.instructor.adminName}.`);
    return { ok: true };
  };

  const resetInstructorConfig = () => {
    setRegistry((prev) => ({
      ...prev,
      instructor: null,
      activeSession: prev.activeSession?.role === 'instructor' ? null : prev.activeSession,
    }));
    setLatestMotivation('Configuración de administrador restablecida.');
  };

  const logoutSession = () => {
    setRegistry((prev) => ({ ...prev, activeSession: null }));
  };

  const markSectionVisited = (section: SectionId) => {
    updateCurrentApprenticeProgress((prev) => {
      if (prev.visitedSections.includes(section)) return prev;
      return {
        ...prev,
        visitedSections: [...prev.visitedSections, section],
      };
    });
  };

  const awardActivity = (activityId: string, points: number, badge?: BadgeId) => {
    updateCurrentApprenticeProgress((prev) => {
      const alreadyDone = prev.completedActivities.includes(activityId);
      const nextPoints = alreadyDone ? prev.points : prev.points + points;
      const nextActivities = alreadyDone
        ? prev.completedActivities
        : [...prev.completedActivities, activityId];

      let nextBadges = prev.unlockedBadges;
      let unlockedNow = false;
      if (badge && !prev.unlockedBadges.includes(badge)) {
        nextBadges = [...prev.unlockedBadges, badge];
        unlockedNow = true;
      }

      if (!alreadyDone || unlockedNow) {
        const badgeObj = badge ? BADGES_CATALOG.find((b) => b.id === badge) : null;
        setLatestMotivation(
          badgeObj
            ? `Insignia desbloqueada: ${badgeObj.title} (+${alreadyDone ? 0 : points} pts)`
            : `Actividad completada (+${points} pts). Sigue explorando.`
        );
      }

      return {
        ...prev,
        points: nextPoints,
        completedActivities: nextActivities,
        unlockedBadges: nextBadges,
        lab1Completed: activityId === 'lab1_scientist' ? true : prev.lab1Completed,
        lab2Completed: activityId === 'lab2_detective' ? true : prev.lab2Completed,
        integrationCompleted:
          activityId === 'section4_integration' ? true : prev.integrationCompleted,
      };
    });
  };

  const saveLab3Invention = (card: TechInventionCard) => {
    updateCurrentApprenticeProgress((prev) => {
      const alreadyDone = prev.completedActivities.includes('lab3_invention');
      const nextPoints = alreadyDone ? prev.points : prev.points + 80;
      const nextActivities = alreadyDone
        ? prev.completedActivities
        : [...prev.completedActivities, 'lab3_invention'];
      const hasBadge = prev.unlockedBadges.includes('inventor_verde');
      const nextBadges = hasBadge
        ? prev.unlockedBadges
        : [...prev.unlockedBadges, 'inventor_verde' as BadgeId];

      setLatestMotivation(
        hasBadge
          ? 'Propuesta tecnológica actualizada en tu ficha creativa.'
          : 'Insignia desbloqueada: Innovador Sostenible (+80 pts)'
      );

      return {
        ...prev,
        points: nextPoints,
        completedActivities: nextActivities,
        unlockedBadges: nextBadges,
        lab3Invention: card,
      };
    });
  };

  const saveDetectiveCase = (data: DetectiveCaseState, allCorrect: boolean) => {
    updateCurrentApprenticeProgress((prev) => {
      const alreadyDone = prev.completedActivities.includes('lab2_detective');
      const earned = allCorrect && !alreadyDone ? 80 : 0;
      const nextActivities =
        allCorrect && !alreadyDone
          ? [...prev.completedActivities, 'lab2_detective']
          : prev.completedActivities;
      const hasBadge = prev.unlockedBadges.includes('detective_info');
      const nextBadges =
        allCorrect && !hasBadge
          ? [...prev.unlockedBadges, 'detective_info' as BadgeId]
          : prev.unlockedBadges;

      if (allCorrect && !hasBadge) {
        setLatestMotivation('Insignia desbloqueada: Detective de la Información (+80 pts)');
      }

      return {
        ...prev,
        points: prev.points + earned,
        completedActivities: nextActivities,
        unlockedBadges: nextBadges,
        lab2Completed: allCorrect ? true : prev.lab2Completed,
        detectiveCase: data,
      };
    });
  };

  const saveQuizScore = (score: number, total: number) => {
    updateCurrentApprenticeProgress((prev) => {
      const alreadyDone = prev.completedActivities.includes('games_final_quiz');
      const pts = alreadyDone ? 0 : Math.max(30, score * 10);
      const nextBest = prev.quizBestScore === null ? score : Math.max(prev.quizBestScore, score);
      const unlockBadge = score >= 7 && !prev.unlockedBadges.includes('maestro_juegos');
      const nextBadges = unlockBadge
        ? [...prev.unlockedBadges, 'maestro_juegos' as BadgeId]
        : prev.unlockedBadges;

      if (unlockBadge) {
        setLatestMotivation(`Insignia desbloqueada: Retador del Conocimiento (${score}/${total})`);
      } else if (!alreadyDone) {
        setLatestMotivation(`Desafío Final completado: ${score}/${total} (+${pts} pts)`);
      }

      return {
        ...prev,
        points: prev.points + pts,
        completedActivities: alreadyDone
          ? prev.completedActivities
          : [...prev.completedActivities, 'games_final_quiz'],
        unlockedBadges: nextBadges,
        quizBestScore: nextBest,
      };
    });
  };

  const updateMission = (patch: Partial<MissionProgress>, completeMission = false) => {
    updateCurrentApprenticeProgress((prev) => {
      const nextMission = { ...prev.mission, ...patch };
      const alreadyDone = prev.completedActivities.includes('final_mission_complete');
      const hasBadge = prev.unlockedBadges.includes('explorador_conocimiento');

      let nextPoints = prev.points;
      let nextActivities = prev.completedActivities;
      let nextBadges = prev.unlockedBadges;

      if (completeMission) {
        if (!alreadyDone) {
          nextPoints += 120;
          nextActivities = [...nextActivities, 'final_mission_complete'];
        }
        if (!hasBadge) {
          nextBadges = [...nextBadges, 'explorador_conocimiento' as BadgeId];
          setLatestMotivation(
            'Misión cumplida: Has obtenido la insignia oficial de Explorador del Conocimiento (+120 pts).'
          );
        }
      }

      return {
        ...prev,
        points: nextPoints,
        completedActivities: nextActivities,
        unlockedBadges: nextBadges,
        mission: nextMission,
      };
    });
  };

  const saveInstructorReview = (
    apprenticeId: string,
    review: Omit<InstructorReview, 'reviewedAt'>
  ) => {
    setRegistry((prev) => ({
      ...prev,
      apprentices: prev.apprentices.map((ap) =>
        ap.id === apprenticeId
          ? {
              ...ap,
              instructorReview: {
                ...review,
                reviewedAt: new Date().toISOString(),
              },
            }
          : ap
      ),
    }));
    setLatestMotivation('Revisión y retroalimentación guardadas para el aprendiz.');
  };

  const importApprenticeProfile = (rawJson: string) => {
    try {
      const parsed = JSON.parse(rawJson) as ApprenticeProfile;
      if (!parsed || !parsed.fullName || !parsed.documentId || !parsed.progress) {
        return { ok: false, message: 'El archivo no corresponde a una entrega válida de aprendiz.' };
      }
      setRegistry((prev) => {
        const existsIdx = prev.apprentices.findIndex(
          (a) => a.documentId.toLowerCase() === parsed.documentId.toLowerCase()
        );
        if (existsIdx >= 0) {
          const updated = [...prev.apprentices];
          updated[existsIdx] = {
            ...parsed,
            id: updated[existsIdx].id,
            instructorReview: updated[existsIdx].instructorReview,
          };
          return { ...prev, apprentices: updated };
        }
        return {
          ...prev,
          apprentices: [
            {
              ...parsed,
              id: parsed.id || `ap_${Date.now()}`,
              instructorReview: parsed.instructorReview || {
                status: 'pendiente',
                feedback: '',
                reviewedAt: '',
              },
            },
            ...prev.apprentices,
          ],
        };
      });
      setLatestMotivation(`Entrega importada correctamente: ${parsed.fullName}.`);
      return { ok: true, message: `Entrega de ${parsed.fullName} importada.` };
    } catch {
      return { ok: false, message: 'No se pudo leer el archivo JSON.' };
    }
  };

  const deleteApprentice = (apprenticeId: string) => {
    setRegistry((prev) => ({
      ...prev,
      apprentices: prev.apprentices.filter((a) => a.id !== apprenticeId),
      activeSession:
        prev.activeSession?.role === 'aprendiz' &&
        prev.activeSession.apprenticeId === apprenticeId
          ? null
          : prev.activeSession,
    }));
    setLatestMotivation('Registro de aprendiz eliminado.');
  };

  const visibleCalendarEvents = registry.calendarEvents.filter((ev) => {
    if (ev.scope === 'grupo') return true;
    if (registry.activeSession?.role === 'instructor') return false;
    return (
      registry.activeSession?.role === 'aprendiz' &&
      ev.ownerId === registry.activeSession.apprenticeId
    );
  });

  const currentActorKey =
    registry.activeSession?.role === 'aprendiz'
      ? registry.activeSession.apprenticeId
      : registry.activeSession?.role === 'instructor'
        ? 'instructor_admin'
        : 'guest';

  const completedEventIds = registry.completedCalendarEventIds[currentActorKey] ?? [];

  const addCalendarEvent = (
    data: Omit<CalendarEvent, 'id' | 'scope' | 'ownerId' | 'createdBy'>
  ) => {
    const isInstructor = registry.activeSession?.role === 'instructor';
    const newEvent: CalendarEvent = {
      ...data,
      id: `cal_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      scope: isInstructor ? 'grupo' : 'personal',
      ownerId:
        registry.activeSession?.role === 'aprendiz'
          ? registry.activeSession.apprenticeId
          : undefined,
      createdBy: isInstructor
        ? registry.instructor?.adminName || 'Instructor'
        : currentApprentice?.fullName || 'Aprendiz',
    };

    setRegistry((prev) => ({
      ...prev,
      calendarEvents: [...prev.calendarEvents, newEvent],
    }));
    setLatestMotivation(
      isInstructor
        ? `Evento agregado al cronograma del grupo: ${data.title}.`
        : `Recordatorio guardado en tu calendario: ${data.title}.`
    );
  };

  const deleteCalendarEvent = (eventId: string) => {
    setRegistry((prev) => ({
      ...prev,
      calendarEvents: prev.calendarEvents.filter((ev) => ev.id !== eventId),
    }));
    setLatestMotivation('Evento eliminado del calendario.');
  };

  const toggleCalendarEventDone = (eventId: string) => {
    setRegistry((prev) => {
      const currentList = prev.completedCalendarEventIds[currentActorKey] ?? [];
      const exists = currentList.includes(eventId);
      const nextList = exists
        ? currentList.filter((id) => id !== eventId)
        : [...currentList, eventId];
      return {
        ...prev,
        completedCalendarEventIds: {
          ...prev.completedCalendarEventIds,
          [currentActorKey]: nextList,
        },
      };
    });
  };

  const resetProgress = () => {
    if (!currentApprentice) return;
    updateCurrentApprenticeProgress(() => createEmptyProgress(currentApprentice.fullName));
    setLatestMotivation('Progreso del aprendiz reiniciado.');
  };

  return (
    <ProgressContext.Provider
      value={{
        session: registry.activeSession,
        apprentices: registry.apprentices,
        currentApprentice,
        instructor: registry.instructor,
        progress,
        currentLevel,
        nextLevel,
        registerApprentice,
        loginApprentice,
        setupSingleInstructor,
        loginInstructor,
        resetInstructorConfig,
        logoutSession,
        markSectionVisited,
        awardActivity,
        saveLab3Invention,
        saveDetectiveCase,
        saveQuizScore,
        updateMission,
        saveInstructorReview,
        importApprenticeProfile,
        deleteApprentice,
        calendarEvents: visibleCalendarEvents,
        completedEventIds,
        addCalendarEvent,
        deleteCalendarEvent,
        toggleCalendarEventDone,
        resetProgress,
        latestMotivation,
        clearMotivation: () => setLatestMotivation(null),
      }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) {
    throw new Error('useProgress must be used within a ProgressProvider');
  }
  return ctx;
}
