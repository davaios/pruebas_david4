import { create } from "zustand"
import type { AssessmentQuestion, AssessmentResponse, CognitiveProfile } from "@/types"

interface AssessmentState {
  // Assessment state
  currentQuestion: number
  questions: AssessmentQuestion[]
  responses: AssessmentResponse[]
  isStarted: boolean
  isCompleted: boolean

  // Results
  cognitiveProfile: CognitiveProfile | null

  // Time tracking
  startTime: number | null
  questionStartTime: number | null

  // Actions
  setQuestions: (questions: AssessmentQuestion[]) => void
  startAssessment: () => void
  answerQuestion: (response: AssessmentResponse) => void
  nextQuestion: () => void
  previousQuestion: () => void
  completeAssessment: (profile: CognitiveProfile) => void
  resetAssessment: () => void
}

export const useAssessmentStore = create<AssessmentState>((set, get) => ({
  currentQuestion: 0,
  questions: [],
  responses: [],
  isStarted: false,
  isCompleted: false,
  cognitiveProfile: null,
  startTime: null,
  questionStartTime: null,

  setQuestions: (questions) => set({ questions }),

  startAssessment: () =>
    set({
      isStarted: true,
      startTime: Date.now(),
      questionStartTime: Date.now(),
      currentQuestion: 0,
      responses: [],
      isCompleted: false,
    }),

  answerQuestion: (response) => {
    const { responses, currentQuestion, questions } = get()
    const existingIndex = responses.findIndex(
      (r) => r.questionId === questions[currentQuestion].id
    )

    if (existingIndex >= 0) {
      const newResponses = [...responses]
      newResponses[existingIndex] = response
      set({ responses: newResponses })
    } else {
      set({ responses: [...responses, response] })
    }
  },

  nextQuestion: () => {
    const { currentQuestion, questions } = get()
    if (currentQuestion < questions.length - 1) {
      set({
        currentQuestion: currentQuestion + 1,
        questionStartTime: Date.now(),
      })
    }
  },

  previousQuestion: () => {
    const { currentQuestion } = get()
    if (currentQuestion > 0) {
      set({
        currentQuestion: currentQuestion - 1,
        questionStartTime: Date.now(),
      })
    }
  },

  completeAssessment: (profile) =>
    set({
      isCompleted: true,
      cognitiveProfile: profile,
    }),

  resetAssessment: () =>
    set({
      currentQuestion: 0,
      responses: [],
      isStarted: false,
      isCompleted: false,
      cognitiveProfile: null,
      startTime: null,
      questionStartTime: null,
    }),
}))
