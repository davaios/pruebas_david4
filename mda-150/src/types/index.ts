export * from "./database"

// Assessment Types
export interface AssessmentQuestion {
  id: string
  text: string
  type: "multiple_choice" | "scale" | "text" | "coding"
  options?: {
    id: string
    text: string
    value: number | string
  }[]
  category: string
  difficulty: number
  timeLimit?: number
}

export interface AssessmentResponse {
  questionId: string
  answer: string | number | string[]
  timeSpent: number
  confidence?: number
}

export interface CognitiveProfile {
  style: "visual" | "auditory" | "kinesthetic" | "reading_writing" | "mixed"
  strengths: string[]
  weaknesses: string[]
  learningSpeed: "slow" | "average" | "fast"
  preferredSessionLength: number
  optimalDifficulty: number
  retentionRate: number
}

// Skill Graph Types
export interface SkillNode {
  id: string
  title: string
  description: string
  status: "locked" | "available" | "in_progress" | "completed" | "mastered"
  progress: number
  estimatedHours: number
  difficulty: number
  position: { x: number; y: number }
  prerequisites: string[]
  children: string[]
}

export interface SkillEdge {
  source: string
  target: string
  type: "prerequisite" | "recommended"
}

export interface SkillGraph {
  nodes: SkillNode[]
  edges: SkillEdge[]
}

// Exercise Types
export interface Exercise {
  id: string
  skillId: string
  type: "multiple_choice" | "coding" | "case_study" | "simulation" | "project"
  title: string
  description: string
  content: ExerciseContent
  difficulty: number
  estimatedMinutes: number
  points: number
}

export interface ExerciseContent {
  instructions: string
  resources?: string[]
  hints?: string[]
  solution?: unknown
  testCases?: TestCase[]
  rubric?: RubricItem[]
}

export interface TestCase {
  input: unknown
  expectedOutput: unknown
  isHidden: boolean
}

export interface RubricItem {
  criterion: string
  maxPoints: number
  description: string
}

// Learning Session Types
export interface LearningSession {
  id: string
  userId: string
  skillId: string
  startedAt: Date
  activities: Activity[]
  metrics: SessionMetrics
}

export interface Activity {
  type: "exercise" | "reading" | "video" | "practice" | "assessment"
  timestamp: Date
  duration: number
  details: unknown
}

export interface SessionMetrics {
  focusScore: number
  accuracyRate: number
  completionRate: number
  frustrationLevel: number
  engagementScore: number
}

// Dashboard Types
export interface DashboardStats {
  totalHoursLearned: number
  skillsCompleted: number
  currentStreak: number
  weeklyGoalProgress: number
  overallProgress: number
}

export interface ProgressData {
  date: string
  hoursLearned: number
  skillsProgress: number
  exercisesCompleted: number
}

// AI Types
export interface AIFeedback {
  overall: string
  strengths: string[]
  improvements: string[]
  suggestions: string[]
  nextSteps: string[]
  confidence: number
}

export interface GeneratedExercise {
  type: Exercise["type"]
  title: string
  description: string
  content: ExerciseContent
  difficulty: number
  context: string
}

// Certificate Types
export interface Certificate {
  id: string
  userId: string
  learningPathId: string
  title: string
  description: string
  issuedAt: Date
  verificationHash: string
  skills: string[]
  totalHours: number
  score: number
}
