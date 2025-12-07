"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  CheckCircle2,
  XCircle,
  HelpCircle,
  Clock,
  ChevronRight,
  Lightbulb,
  Code,
  FileText,
  Sparkles,
  RotateCcw,
} from "lucide-react"
import type { Exercise, AIFeedback } from "@/types"

interface ExerciseViewerProps {
  exercise: Exercise
  onComplete: (answer: unknown, isCorrect: boolean, feedback: AIFeedback) => void
  onSkip: () => void
  onHint: () => void
}

export function ExerciseViewer({ exercise, onComplete, onSkip, onHint }: ExerciseViewerProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null)
  const [codeAnswer, setCodeAnswer] = useState(
    (exercise.content as { starterCode?: string }).starterCode || ""
  )
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [result, setResult] = useState<{
    isCorrect: boolean
    feedback: AIFeedback
  } | null>(null)
  const [showHint, setShowHint] = useState(false)
  const [timeSpent, setTimeSpent] = useState(0)
  const [hintsUsed, setHintsUsed] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeSpent((prev) => prev + 1)
    }, 1000)
    return () => clearInterval(timer)
  }, [])

  const handleSubmit = async () => {
    setIsSubmitting(true)

    // Simulate AI evaluation
    await new Promise((resolve) => setTimeout(resolve, 1500))

    const isCorrect =
      exercise.type === "multiple_choice"
        ? selectedAnswer === (exercise.content as { correctAnswer: string }).correctAnswer
        : true // For coding, would need actual evaluation

    const feedback: AIFeedback = {
      overall: isCorrect
        ? "¡Excelente trabajo! Has demostrado una comprensión sólida del concepto."
        : "Casi lo logras. Revisa el concepto y vuelve a intentarlo.",
      strengths: isCorrect
        ? ["Comprensión del concepto", "Aplicación correcta"]
        : ["Buen intento", "Identificaste los elementos clave"],
      improvements: isCorrect
        ? []
        : ["Revisa la sintaxis", "Considera los casos límite"],
      suggestions: [
        "Practica con ejercicios similares",
        "Revisa la documentación oficial",
      ],
      nextSteps: ["Continúa con el siguiente ejercicio", "Explora temas relacionados"],
      confidence: isCorrect ? 0.95 : 0.6,
    }

    setResult({ isCorrect, feedback })
    setIsSubmitting(false)
  }

  const handleContinue = () => {
    if (result) {
      onComplete(
        exercise.type === "multiple_choice" ? selectedAnswer : codeAnswer,
        result.isCorrect,
        result.feedback
      )
    }
  }

  const handleRetry = () => {
    setResult(null)
    setSelectedAnswer(null)
    setTimeSpent(0)
  }

  const handleShowHint = () => {
    setShowHint(true)
    setHintsUsed((prev) => prev + 1)
    onHint()
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const hints = (exercise.content as { hints?: string[] }).hints || []
  const options = (exercise.content as { options?: { id: string; text: string }[] }).options || []

  if (result) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="space-y-6"
      >
        <Card
          className={`border-2 ${
            result.isCorrect ? "border-emerald-200 bg-emerald-50" : "border-amber-200 bg-amber-50"
          }`}
        >
          <CardHeader className="pb-3">
            <div className="flex items-center gap-3">
              {result.isCorrect ? (
                <div className="w-12 h-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                </div>
              ) : (
                <div className="w-12 h-12 bg-amber-100 rounded-xl flex items-center justify-center">
                  <XCircle className="w-6 h-6 text-amber-600" />
                </div>
              )}
              <div>
                <CardTitle
                  className={result.isCorrect ? "text-emerald-900" : "text-amber-900"}
                >
                  {result.isCorrect ? "¡Correcto!" : "Casi lo logras"}
                </CardTitle>
                <CardDescription
                  className={result.isCorrect ? "text-emerald-700" : "text-amber-700"}
                >
                  {result.feedback.overall}
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Strengths */}
            {result.feedback.strengths.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-slate-700 mb-2">Fortalezas</h4>
                <ul className="space-y-1">
                  {result.feedback.strengths.map((strength, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      {strength}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Improvements */}
            {result.feedback.improvements.length > 0 && (
              <div>
                <h4 className="text-sm font-medium text-slate-700 mb-2">
                  Áreas de mejora
                </h4>
                <ul className="space-y-1">
                  {result.feedback.improvements.map((improvement, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-slate-600">
                      <Lightbulb className="w-4 h-4 text-amber-500" />
                      {improvement}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Stats */}
            <div className="flex items-center gap-4 pt-3 border-t border-slate-200">
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Clock className="w-4 h-4" />
                {formatTime(timeSpent)}
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <HelpCircle className="w-4 h-4" />
                {hintsUsed} pistas usadas
              </div>
              <Badge variant={result.isCorrect ? "success" : "warning"}>
                +{result.isCorrect ? exercise.points : Math.round(exercise.points * 0.3)} puntos
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Actions */}
        <div className="flex items-center justify-between">
          {!result.isCorrect && (
            <Button variant="outline" onClick={handleRetry}>
              <RotateCcw className="w-4 h-4 mr-2" />
              Reintentar
            </Button>
          )}
          <div className="ml-auto">
            <Button onClick={handleContinue}>
              Siguiente ejercicio
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Exercise Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl flex items-center justify-center ${
              exercise.type === "coding"
                ? "bg-purple-100"
                : exercise.type === "case_study"
                ? "bg-amber-100"
                : "bg-indigo-100"
            }`}
          >
            {exercise.type === "coding" ? (
              <Code className="w-5 h-5 text-purple-600" />
            ) : exercise.type === "case_study" ? (
              <FileText className="w-5 h-5 text-amber-600" />
            ) : (
              <HelpCircle className="w-5 h-5 text-indigo-600" />
            )}
          </div>
          <div>
            <h2 className="text-xl font-semibold text-slate-900">{exercise.title}</h2>
            <p className="text-sm text-slate-500">{exercise.description}</p>
          </div>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-slate-500">
            <Clock className="w-4 h-4" />
            <span className="font-mono">{formatTime(timeSpent)}</span>
          </div>
          <Badge>
            {exercise.points} pts
          </Badge>
        </div>
      </div>

      {/* Exercise Content */}
      <Card>
        <CardContent className="p-6">
          {exercise.type === "multiple_choice" && (
            <div className="space-y-4">
              <p className="text-lg text-slate-900">
                {(exercise.content as { question: string }).question}
              </p>
              <div className="space-y-3">
                {options.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setSelectedAnswer(option.id)}
                    className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                      selectedAnswer === option.id
                        ? "border-indigo-500 bg-indigo-50"
                        : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                          selectedAnswer === option.id
                            ? "border-indigo-500 bg-indigo-500"
                            : "border-slate-300"
                        }`}
                      >
                        {selectedAnswer === option.id && (
                          <div className="w-2 h-2 bg-white rounded-full" />
                        )}
                      </div>
                      <span className="text-slate-700">{option.text}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {exercise.type === "coding" && (
            <div className="space-y-4">
              <div className="prose prose-sm max-w-none">
                <p>{(exercise.content as { instructions: string }).instructions}</p>
              </div>
              <div className="relative">
                <textarea
                  value={codeAnswer}
                  onChange={(e) => setCodeAnswer(e.target.value)}
                  className="w-full h-64 p-4 font-mono text-sm bg-slate-900 text-slate-100 rounded-xl border-0 focus:ring-2 focus:ring-indigo-500"
                  placeholder="Escribe tu código aquí..."
                />
              </div>
            </div>
          )}

          {exercise.type === "case_study" && (
            <div className="space-y-4">
              <div className="p-4 bg-slate-50 rounded-xl">
                <h4 className="font-medium text-slate-900 mb-2">Escenario</h4>
                <p className="text-slate-600">
                  {(exercise.content as { scenario: string }).scenario}
                </p>
              </div>
              <div>
                <h4 className="font-medium text-slate-900 mb-2">Tareas</h4>
                <ul className="space-y-2">
                  {((exercise.content as { tasks?: string[] }).tasks || []).map((task, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="w-6 h-6 bg-indigo-100 text-indigo-700 rounded-full flex items-center justify-center text-sm flex-shrink-0">
                        {i + 1}
                      </span>
                      <span className="text-slate-600">{task}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <textarea
                value={codeAnswer}
                onChange={(e) => setCodeAnswer(e.target.value)}
                className="w-full h-48 p-4 font-mono text-sm bg-slate-900 text-slate-100 rounded-xl border-0 focus:ring-2 focus:ring-indigo-500"
                placeholder="Escribe tu solución aquí..."
              />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Hint Section */}
      <AnimatePresence>
        {showHint && hints.length > 0 && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <Card className="bg-amber-50 border-amber-200">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <Lightbulb className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-amber-900 mb-1">Pista</h4>
                    <p className="text-amber-700">
                      {hints[Math.min(hintsUsed - 1, hints.length - 1)]}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Actions */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          {hints.length > 0 && hintsUsed < hints.length && (
            <Button variant="outline" onClick={handleShowHint}>
              <Lightbulb className="w-4 h-4 mr-2" />
              Pista ({hints.length - hintsUsed} disponibles)
            </Button>
          )}
          <Button variant="ghost" onClick={onSkip}>
            Saltar
          </Button>
        </div>
        <Button
          onClick={handleSubmit}
          disabled={
            (exercise.type === "multiple_choice" && !selectedAnswer) ||
            isSubmitting
          }
          loading={isSubmitting}
        >
          <Sparkles className="w-4 h-4 mr-2" />
          Evaluar con IA
        </Button>
      </div>
    </div>
  )
}
