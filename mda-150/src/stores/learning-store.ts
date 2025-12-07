import { create } from "zustand"
import type { SkillNode, SkillGraph, Exercise, LearningSession, SessionMetrics } from "@/types"

interface LearningState {
  // Skill Graph
  skillGraph: SkillGraph | null
  selectedSkill: SkillNode | null
  activePathId: string | null

  // Current Session
  currentSession: LearningSession | null
  currentExercise: Exercise | null
  exerciseIndex: number

  // Metrics
  sessionMetrics: SessionMetrics | null

  // Actions
  setSkillGraph: (graph: SkillGraph) => void
  selectSkill: (skill: SkillNode | null) => void
  setActivePath: (pathId: string) => void
  startSession: (session: LearningSession) => void
  endSession: () => void
  setCurrentExercise: (exercise: Exercise | null) => void
  nextExercise: () => void
  updateMetrics: (metrics: Partial<SessionMetrics>) => void
  updateSkillProgress: (skillId: string, progress: number) => void
}

export const useLearningStore = create<LearningState>((set, get) => ({
  skillGraph: null,
  selectedSkill: null,
  activePathId: null,
  currentSession: null,
  currentExercise: null,
  exerciseIndex: 0,
  sessionMetrics: null,

  setSkillGraph: (skillGraph) => set({ skillGraph }),

  selectSkill: (selectedSkill) => set({ selectedSkill }),

  setActivePath: (activePathId) => set({ activePathId }),

  startSession: (session) =>
    set({
      currentSession: session,
      sessionMetrics: {
        focusScore: 100,
        accuracyRate: 0,
        completionRate: 0,
        frustrationLevel: 0,
        engagementScore: 100,
      },
    }),

  endSession: () =>
    set({
      currentSession: null,
      currentExercise: null,
      exerciseIndex: 0,
    }),

  setCurrentExercise: (currentExercise) => set({ currentExercise }),

  nextExercise: () => {
    const { exerciseIndex } = get()
    set({ exerciseIndex: exerciseIndex + 1, currentExercise: null })
  },

  updateMetrics: (metrics) => {
    const { sessionMetrics } = get()
    if (sessionMetrics) {
      set({
        sessionMetrics: { ...sessionMetrics, ...metrics },
      })
    }
  },

  updateSkillProgress: (skillId, progress) => {
    const { skillGraph } = get()
    if (skillGraph) {
      const updatedNodes = skillGraph.nodes.map((node) =>
        node.id === skillId
          ? {
              ...node,
              progress,
              status:
                progress >= 100
                  ? ("completed" as const)
                  : progress > 0
                  ? ("in_progress" as const)
                  : node.status,
            }
          : node
      )
      set({
        skillGraph: { ...skillGraph, nodes: updatedNodes },
      })
    }
  },
}))
