export type SectionId =
  | 'inicio'
  | 'ciencia'
  | 'investigacion'
  | 'tecnologia'
  | 'integracion'
  | 'juegos'
  | 'mision'
  | 'calendario';

export type UserRole = 'aprendiz' | 'instructor';

export type BadgeId =
  | 'cientifico_curioso'
  | 'detective_info'
  | 'inventor_verde'
  | 'estratega_sena'
  | 'maestro_juegos'
  | 'explorador_conocimiento';

export interface BadgeInfo {
  id: BadgeId;
  title: string;
  description: string;
  section: SectionId;
}

export interface TechInventionCard {
  name: string;
  problem: string;
  materials: string;
  howItWorks: string;
  environmentalBenefit: string;
  createdAt?: string;
}

export interface DetectiveCaseState {
  selectedEnvironment: 'campo' | 'laboratorio' | null;
  reasoning: string;
  knowledgeMatches: Record<string, string>;
  submitted: boolean;
}

export interface MissionProgress {
  studentName: string;
  stage1Completed: boolean;
  stage1Choice: string | null;
  stage2Completed: boolean;
  stage2Choice: string | null;
  stage2Question: string;
  stage3Completed: boolean;
  stage3Choice: string | null;
  stage3Proposal: string;
}

export interface LearningProgressState {
  points: number;
  completedActivities: string[];
  unlockedBadges: BadgeId[];
  visitedSections: SectionId[];
  lab1Completed: boolean;
  lab2Completed: boolean;
  lab3Invention: TechInventionCard | null;
  detectiveCase: DetectiveCaseState;
  integrationCompleted: boolean;
  quizBestScore: number | null;
  mission: MissionProgress;
}

export interface InstructorReview {
  status: 'pendiente' | 'aprobado' | 'observaciones';
  feedback: string;
  reviewedAt: string;
}

export interface ApprenticeProfile {
  id: string;
  fullName: string;
  documentId: string;
  ficha: string;
  createdAt: string;
  lastActiveAt: string;
  progress: LearningProgressState;
  instructorReview: InstructorReview;
}

export interface InstructorConfig {
  adminName: string;
  adminPin: string;
  configuredAt: string;
}

export type ActiveSession =
  | { role: 'aprendiz'; apprenticeId: string }
  | { role: 'instructor' }
  | null;

export interface QuizQuestion {
  id: string;
  lab: 'ciencia' | 'investigacion' | 'tecnologia';
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TrueFalseStatement {
  id: string;
  lab: 'ciencia' | 'investigacion' | 'tecnologia';
  statement: string;
  isTrue: boolean;
  explanation: string;
}

export interface MatchPair {
  id: string;
  term: string;
  definition: string;
}

export interface DilemmaCase {
  id: string;
  context: 'Vida cotidiana' | 'Entorno empresarial';
  title: string;
  scenario: string;
  options: {
    id: string;
    label: string;
    isRecommended: boolean;
    feedback: string;
  }[];
}

export type CalendarEventCategory =
  | 'laboratorio'
  | 'entrega'
  | 'sesion'
  | 'recordatorio';

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // YYYY-MM-DD
  time: string; // HH:MM
  category: CalendarEventCategory;
  description: string;
  relatedSection?: SectionId;
  scope: 'grupo' | 'personal';
  ownerId?: string;
  createdBy: string;
}

