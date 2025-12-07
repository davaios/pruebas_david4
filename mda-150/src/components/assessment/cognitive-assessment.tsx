"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { useAssessmentStore } from "@/stores/assessment-store"
import {
  Brain,
  Clock,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  Lightbulb,
  Eye,
  Ear,
  Hand,
  BookOpen,
} from "lucide-react"
import type { AssessmentQuestion, CognitiveProfile } from "@/types"

const cognitiveQuestions: AssessmentQuestion[] = [
  {
    id: "cog_1",
    text: "Cuando aprendes algo nuevo, prefieres:",
    type: "multiple_choice",
    options: [
      { id: "v", text: "Ver diagramas, gráficos y videos", value: "visual" },
      { id: "a", text: "Escuchar explicaciones y podcasts", value: "auditory" },
      { id: "k", text: "Practicar y experimentar directamente", value: "kinesthetic" },
      { id: "r", text: "Leer documentación y tomar notas", value: "reading_writing" },
    ],
    category: "learning_style",
    difficulty: 1,
  },
  {
    id: "cog_2",
    text: "Para recordar información importante, normalmente:",
    type: "multiple_choice",
    options: [
      { id: "v", text: "Creo mapas mentales o dibujos", value: "visual" },
      { id: "a", text: "Me lo repito en voz alta o grabo notas de voz", value: "auditory" },
      { id: "k", text: "Escribo mientras camino o me muevo", value: "kinesthetic" },
      { id: "r", text: "Hago resúmenes y listas detalladas", value: "reading_writing" },
    ],
    category: "memory_preference",
    difficulty: 1,
  },
  {
    id: "cog_3",
    text: "En una reunión de trabajo o clase, tiendes a:",
    type: "multiple_choice",
    options: [
      { id: "v", text: "Dibujar ideas en la pizarra o usar presentaciones visuales", value: "visual" },
      { id: "a", text: "Participar activamente en la discusión verbal", value: "auditory" },
      { id: "k", text: "Tomar notas activamente y mover objetos físicos", value: "kinesthetic" },
      { id: "r", text: "Tomar notas detalladas y revisar documentos", value: "reading_writing" },
    ],
    category: "participation_style",
    difficulty: 1,
  },
  {
    id: "cog_4",
    text: "Al resolver un problema complejo, tu primer instinto es:",
    type: "multiple_choice",
    options: [
      { id: "v", text: "Dibujar el problema o visualizarlo mentalmente", value: "visual" },
      { id: "a", text: "Hablar sobre el problema con alguien", value: "auditory" },
      { id: "k", text: "Experimentar con diferentes soluciones", value: "kinesthetic" },
      { id: "r", text: "Investigar y leer sobre problemas similares", value: "reading_writing" },
    ],
    category: "problem_solving",
    difficulty: 2,
  },
  {
    id: "cog_5",
    text: "Tu ambiente de estudio ideal incluye:",
    type: "multiple_choice",
    options: [
      { id: "v", text: "Buena iluminación, colores y organización visual", value: "visual" },
      { id: "a", text: "Música de fondo o silencio total controlado", value: "auditory" },
      { id: "k", text: "Espacio para moverte y objetos para manipular", value: "kinesthetic" },
      { id: "r", text: "Muchos libros, artículos y materiales de referencia", value: "reading_writing" },
    ],
    category: "environment",
    difficulty: 1,
  },
  {
    id: "cog_6",
    text: "Cuando recibes instrucciones para una tarea nueva:",
    type: "multiple_choice",
    options: [
      { id: "v", text: "Prefiero que me muestren cómo hacerlo", value: "visual" },
      { id: "a", text: "Prefiero que me lo expliquen verbalmente", value: "auditory" },
      { id: "k", text: "Prefiero intentarlo yo mismo mientras me guían", value: "kinesthetic" },
      { id: "r", text: "Prefiero tener instrucciones escritas paso a paso", value: "reading_writing" },
    ],
    category: "instruction_preference",
    difficulty: 1,
  },
  {
    id: "cog_7",
    text: "¿Cuántas horas al día puedes mantener concentración profunda?",
    type: "scale",
    options: [
      { id: "1", text: "1-2 horas", value: 1.5 },
      { id: "2", text: "2-4 horas", value: 3 },
      { id: "3", text: "4-6 horas", value: 5 },
      { id: "4", text: "Más de 6 horas", value: 7 },
    ],
    category: "focus_capacity",
    difficulty: 1,
  },
  {
    id: "cog_8",
    text: "¿Con qué frecuencia revisas material que ya aprendiste?",
    type: "scale",
    options: [
      { id: "1", text: "Raramente (una vez al mes o menos)", value: 1 },
      { id: "2", text: "Ocasionalmente (cada 2 semanas)", value: 2 },
      { id: "3", text: "Frecuentemente (cada semana)", value: 3 },
      { id: "4", text: "Muy frecuentemente (varias veces por semana)", value: 4 },
    ],
    category: "review_habit",
    difficulty: 1,
  },
  {
    id: "cog_9",
    text: "Cuando te frustras al aprender algo nuevo, generalmente:",
    type: "multiple_choice",
    options: [
      { id: "a", text: "Tomo un descanso y vuelvo más tarde", value: "break" },
      { id: "b", text: "Busco recursos alternativos para entenderlo", value: "alternative" },
      { id: "c", text: "Pido ayuda a alguien más experto", value: "help" },
      { id: "d", text: "Persisto hasta que lo entiendo", value: "persist" },
    ],
    category: "frustration_response",
    difficulty: 2,
  },
  {
    id: "cog_10",
    text: "¿Cuál es tu objetivo principal al usar esta plataforma?",
    type: "multiple_choice",
    options: [
      { id: "a", text: "Cambiar de carrera profesional", value: "career_change" },
      { id: "b", text: "Mejorar mis habilidades actuales", value: "skill_improvement" },
      { id: "c", text: "Obtener una certificación específica", value: "certification" },
      { id: "d", text: "Explorar nuevas áreas de conocimiento", value: "exploration" },
    ],
    category: "goal",
    difficulty: 1,
  },
]

interface CognitiveAssessmentProps {
  onComplete: (profile: CognitiveProfile) => void
}

export function CognitiveAssessment({ onComplete }: CognitiveAssessmentProps) {
  const {
    currentQuestion,
    questions,
    responses,
    isStarted,
    setQuestions,
    startAssessment,
    answerQuestion,
    nextQuestion,
    previousQuestion,
    questionStartTime,
  } = useAssessmentStore()

  const [selectedOption, setSelectedOption] = useState<string | null>(null)
  const [timeRemaining, setTimeRemaining] = useState(30 * 60) // 30 minutes

  useEffect(() => {
    setQuestions(cognitiveQuestions)
  }, [setQuestions])

  useEffect(() => {
    if (isStarted && timeRemaining > 0) {
      const timer = setInterval(() => {
        setTimeRemaining((prev) => prev - 1)
      }, 1000)
      return () => clearInterval(timer)
    }
  }, [isStarted, timeRemaining])

  useEffect(() => {
    // Load previous answer if exists
    const currentQ = questions[currentQuestion]
    if (currentQ) {
      const existingResponse = responses.find((r) => r.questionId === currentQ.id)
      if (existingResponse) {
        setSelectedOption(existingResponse.answer as string)
      } else {
        setSelectedOption(null)
      }
    }
  }, [currentQuestion, questions, responses])

  const handleAnswer = (optionId: string) => {
    setSelectedOption(optionId)
  }

  const handleNext = () => {
    if (selectedOption && questions[currentQuestion]) {
      const timeSpent = questionStartTime
        ? Math.round((Date.now() - questionStartTime) / 1000)
        : 0

      answerQuestion({
        questionId: questions[currentQuestion].id,
        answer: selectedOption,
        timeSpent,
      })

      if (currentQuestion < questions.length - 1) {
        nextQuestion()
        setSelectedOption(null)
      } else {
        // Complete assessment and calculate profile
        const profile = calculateCognitiveProfile()
        onComplete(profile)
      }
    }
  }

  const calculateCognitiveProfile = (): CognitiveProfile => {
    const styleCount: Record<string, number> = {
      visual: 0,
      auditory: 0,
      kinesthetic: 0,
      reading_writing: 0,
    }

    responses.forEach((response) => {
      const question = questions.find((q) => q.id === response.questionId)
      if (question && question.category.includes("style") ||
          question?.category === "learning_style" ||
          question?.category === "memory_preference" ||
          question?.category === "participation_style" ||
          question?.category === "problem_solving" ||
          question?.category === "environment" ||
          question?.category === "instruction_preference") {
        const option = question.options?.find((o) => o.id === response.answer)
        if (option && typeof option.value === "string" && styleCount[option.value] !== undefined) {
          styleCount[option.value]++
        }
      }
    })

    // Determine dominant style
    let dominantStyle: CognitiveProfile["style"] = "mixed"
    let maxCount = 0
    Object.entries(styleCount).forEach(([style, count]) => {
      if (count > maxCount) {
        maxCount = count
        dominantStyle = style as CognitiveProfile["style"]
      }
    })

    // Check if mixed (no clear dominant style)
    const totalStyleQuestions = Object.values(styleCount).reduce((a, b) => a + b, 0)
    if (maxCount < totalStyleQuestions * 0.4) {
      dominantStyle = "mixed"
    }

    // Calculate other profile attributes
    const focusResponse = responses.find((r) => r.questionId === "cog_7")
    const sessionLength = focusResponse
      ? (questions.find((q) => q.id === "cog_7")?.options?.find((o) => o.id === focusResponse.answer)?.value as number) || 3
      : 3

    const reviewResponse = responses.find((r) => r.questionId === "cog_8")
    const retentionRate = reviewResponse
      ? ((questions.find((q) => q.id === "cog_8")?.options?.find((o) => o.id === reviewResponse.answer)?.value as number) || 2) * 0.25
      : 0.5

    // Determine strengths and weaknesses based on style
    const strengths: string[] = []
    const weaknesses: string[] = []

    switch (dominantStyle) {
      case "visual":
        strengths.push("Comprensión de diagramas y gráficos", "Memoria visual", "Pensamiento espacial")
        weaknesses.push("Procesamiento de información auditiva", "Instrucciones verbales largas")
        break
      case "auditory":
        strengths.push("Comprensión oral", "Discusión y debate", "Retención de explicaciones verbales")
        weaknesses.push("Trabajo en ambientes ruidosos", "Tareas que requieren lectura extensa")
        break
      case "kinesthetic":
        strengths.push("Aprendizaje práctico", "Resolución de problemas hands-on", "Memoria muscular")
        weaknesses.push("Sesiones de estudio largas sentado", "Conceptos abstractos sin práctica")
        break
      case "reading_writing":
        strengths.push("Toma de notas", "Análisis de texto", "Documentación detallada")
        weaknesses.push("Aprendizaje sin material escrito", "Instrucciones solo verbales")
        break
      default:
        strengths.push("Adaptabilidad", "Múltiples métodos de aprendizaje", "Versatilidad")
        weaknesses.push("Puede dispersarse con muchos formatos", "Necesita variedad para mantener interés")
    }

    return {
      style: dominantStyle,
      strengths,
      weaknesses,
      learningSpeed: "average",
      preferredSessionLength: sessionLength * 60, // Convert to minutes
      optimalDifficulty: 0.6,
      retentionRate,
    }
  }

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    const secs = seconds % 60
    return `${mins}:${secs.toString().padStart(2, "0")}`
  }

  const progress = questions.length > 0 ? ((currentQuestion + 1) / questions.length) * 100 : 0
  const currentQ = questions[currentQuestion]

  const getStyleIcon = (style: string) => {
    switch (style) {
      case "visual":
        return <Eye className="w-5 h-5" />
      case "auditory":
        return <Ear className="w-5 h-5" />
      case "kinesthetic":
        return <Hand className="w-5 h-5" />
      case "reading_writing":
        return <BookOpen className="w-5 h-5" />
      default:
        return <Brain className="w-5 h-5" />
    }
  }

  if (!isStarted) {
    return (
      <Card className="max-w-2xl mx-auto">
        <CardHeader className="text-center pb-2">
          <div className="mx-auto w-16 h-16 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center mb-4">
            <Brain className="w-8 h-8 text-white" />
          </div>
          <CardTitle className="text-2xl">Diagnóstico Cognitivo Inicial</CardTitle>
          <CardDescription className="text-base mt-2">
            Este assessment nos ayudará a crear tu perfil de aprendizaje personalizado
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 bg-slate-50 rounded-xl">
              <div className="flex items-center gap-2 text-slate-600 mb-1">
                <Clock className="w-4 h-4" />
                <span className="text-sm font-medium">Duración</span>
              </div>
              <p className="text-lg font-semibold text-slate-900">~15 minutos</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl">
              <div className="flex items-center gap-2 text-slate-600 mb-1">
                <Lightbulb className="w-4 h-4" />
                <span className="text-sm font-medium">Preguntas</span>
              </div>
              <p className="text-lg font-semibold text-slate-900">{cognitiveQuestions.length} preguntas</p>
            </div>
          </div>

          <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4">
            <h4 className="font-medium text-indigo-900 mb-2">¿Qué evaluaremos?</h4>
            <ul className="space-y-2 text-sm text-indigo-700">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                Tu estilo de aprendizaje predominante
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                Capacidad de concentración y sesiones óptimas
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                Preferencias de contenido y formato
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-indigo-500" />
                Objetivos y motivaciones de aprendizaje
              </li>
            </ul>
          </div>

          <Button onClick={startAssessment} className="w-full" size="lg">
            Comenzar Diagnóstico
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      {/* Progress Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Badge variant="secondary">
            Pregunta {currentQuestion + 1} de {questions.length}
          </Badge>
          <span className="text-sm text-slate-500">
            {currentQ?.category.replace("_", " ")}
          </span>
        </div>
        <div className="flex items-center gap-2 text-slate-600">
          <Clock className="w-4 h-4" />
          <span className="font-mono text-sm">{formatTime(timeRemaining)}</span>
        </div>
      </div>

      <Progress value={progress} variant="gradient" size="sm" />

      {/* Question Card */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentQuestion}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          <Card>
            <CardHeader>
              <CardTitle className="text-xl leading-relaxed">{currentQ?.text}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {currentQ?.options?.map((option) => (
                <button
                  key={option.id}
                  onClick={() => handleAnswer(option.id)}
                  className={`w-full p-4 rounded-xl border-2 text-left transition-all duration-200 ${
                    selectedOption === option.id
                      ? "border-indigo-500 bg-indigo-50 shadow-md"
                      : "border-slate-200 hover:border-slate-300 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <div
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-colors ${
                        selectedOption === option.id
                          ? "border-indigo-500 bg-indigo-500"
                          : "border-slate-300"
                      }`}
                    >
                      {selectedOption === option.id && (
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          className="w-2 h-2 bg-white rounded-full"
                        />
                      )}
                    </div>
                    <span
                      className={`font-medium ${
                        selectedOption === option.id ? "text-indigo-900" : "text-slate-700"
                      }`}
                    >
                      {option.text}
                    </span>
                  </div>
                </button>
              ))}
            </CardContent>
          </Card>
        </motion.div>
      </AnimatePresence>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button
          variant="outline"
          onClick={previousQuestion}
          disabled={currentQuestion === 0}
        >
          <ChevronLeft className="w-4 h-4 mr-2" />
          Anterior
        </Button>
        <Button onClick={handleNext} disabled={!selectedOption}>
          {currentQuestion === questions.length - 1 ? "Finalizar" : "Siguiente"}
          <ChevronRight className="w-4 h-4 ml-2" />
        </Button>
      </div>
    </div>
  )
}
