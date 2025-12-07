"use client"

import { useState, useEffect } from "react"
import { useSearchParams } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ExerciseViewer } from "@/components/practice/exercise-viewer"
import { useLearningStore } from "@/stores/learning-store"
import {
  Target,
  Clock,
  Zap,
  Trophy,
  ArrowLeft,
  Sparkles,
  Play,
  Brain,
} from "lucide-react"
import type { Exercise, AIFeedback } from "@/types"
import Link from "next/link"

// Sample exercises
const sampleExercises: Exercise[] = [
  {
    id: "1",
    skillId: "2",
    type: "multiple_choice",
    title: "Variables y Tipos de Datos",
    description: "Identifica los tipos de datos correctos en Python",
    content: {
      question: "¿Cuál es el tipo de dato de la variable x = 3.14?",
      options: [
        { id: "a", text: "int" },
        { id: "b", text: "float" },
        { id: "c", text: "str" },
        { id: "d", text: "bool" },
      ],
      correctAnswer: "b",
      explanation: "3.14 es un número decimal, por lo tanto es de tipo float en Python.",
    },
    difficulty: 1,
    estimatedMinutes: 5,
    points: 10,
  },
  {
    id: "2",
    skillId: "2",
    type: "coding",
    title: "Tu Primera Lista",
    description: "Crea una lista con los números del 1 al 5 y calcula su suma",
    content: {
      instructions:
        "Crea una lista llamada `numeros` con los valores 1, 2, 3, 4, 5 y usa la función sum() para calcular la suma.",
      starterCode: "# Crea tu lista aquí\nnumeros = \n\n# Calcula la suma\nsuma = ",
      solution: "numeros = [1, 2, 3, 4, 5]\nsuma = sum(numeros)",
      hints: [
        "Una lista se crea con corchetes []",
        "La función sum() suma todos los elementos de una lista",
      ],
    },
    difficulty: 1,
    estimatedMinutes: 10,
    points: 20,
  },
  {
    id: "3",
    skillId: "2",
    type: "multiple_choice",
    title: "Operaciones con Listas",
    description: "Comprende las operaciones básicas con listas en Python",
    content: {
      question: "¿Qué resultado devuelve len([1, 2, 3, 4, 5])?",
      options: [
        { id: "a", text: "4" },
        { id: "b", text: "5" },
        { id: "c", text: "15" },
        { id: "d", text: "Error" },
      ],
      correctAnswer: "b",
      explanation: "La función len() devuelve la cantidad de elementos en la lista, que son 5.",
    },
    difficulty: 1,
    estimatedMinutes: 3,
    points: 10,
  },
  {
    id: "4",
    skillId: "2",
    type: "coding",
    title: "Funciones Básicas",
    description: "Crea una función que calcule el área de un círculo",
    content: {
      instructions:
        "Define una función llamada `area_circulo` que reciba el radio como parámetro y retorne el área (π * r²). Usa 3.14159 como valor de π.",
      starterCode: "def area_circulo(radio):\n    # Tu código aquí\n    pass",
      solution: "def area_circulo(radio):\n    pi = 3.14159\n    return pi * radio ** 2",
      hints: [
        "Recuerda usar ** para potencias",
        "El área de un círculo es π multiplicado por el radio al cuadrado",
      ],
    },
    difficulty: 2,
    estimatedMinutes: 15,
    points: 25,
  },
  {
    id: "5",
    skillId: "2",
    type: "case_study",
    title: "Análisis de Ventas Básico",
    description: "Usa Python para analizar un pequeño conjunto de datos de ventas",
    content: {
      scenario:
        "Eres analista de datos en una tienda online. Tienes los siguientes datos de ventas del último mes: productos=['Laptop', 'Mouse', 'Teclado', 'Monitor', 'Auriculares'], ventas=[15, 45, 30, 20, 60], precios=[800, 25, 50, 300, 75]",
      tasks: [
        "Calcula el total de unidades vendidas",
        "Encuentra el producto más vendido",
        "Calcula los ingresos totales (ventas * precio para cada producto)",
      ],
    },
    difficulty: 2,
    estimatedMinutes: 25,
    points: 40,
  },
]

export default function PracticePage() {
  const searchParams = useSearchParams()
  const skillId = searchParams.get("skill")

  const [sessionStarted, setSessionStarted] = useState(false)
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0)
  const [completedExercises, setCompletedExercises] = useState<string[]>([])
  const [sessionStats, setSessionStats] = useState({
    totalPoints: 0,
    correctAnswers: 0,
    totalTime: 0,
  })
  const [isSessionComplete, setIsSessionComplete] = useState(false)

  const currentExercise = sampleExercises[currentExerciseIndex]
  const progress = (currentExerciseIndex / sampleExercises.length) * 100

  const startSession = () => {
    setSessionStarted(true)
    setCurrentExerciseIndex(0)
    setCompletedExercises([])
    setSessionStats({ totalPoints: 0, correctAnswers: 0, totalTime: 0 })
    setIsSessionComplete(false)
  }

  const handleExerciseComplete = (
    answer: unknown,
    isCorrect: boolean,
    feedback: AIFeedback
  ) => {
    setCompletedExercises((prev) => [...prev, currentExercise.id])
    setSessionStats((prev) => ({
      totalPoints:
        prev.totalPoints + (isCorrect ? currentExercise.points : Math.round(currentExercise.points * 0.3)),
      correctAnswers: prev.correctAnswers + (isCorrect ? 1 : 0),
      totalTime: prev.totalTime + currentExercise.estimatedMinutes,
    }))

    if (currentExerciseIndex < sampleExercises.length - 1) {
      setCurrentExerciseIndex((prev) => prev + 1)
    } else {
      setIsSessionComplete(true)
    }
  }

  const handleSkip = () => {
    if (currentExerciseIndex < sampleExercises.length - 1) {
      setCurrentExerciseIndex((prev) => prev + 1)
    } else {
      setIsSessionComplete(true)
    }
  }

  const handleHint = () => {
    // Track hint usage
  }

  if (isSessionComplete) {
    return (
      <div className="max-w-2xl mx-auto py-8">
        <Card className="text-center">
          <CardHeader>
            <div className="mx-auto w-20 h-20 bg-gradient-to-br from-amber-400 to-orange-500 rounded-3xl flex items-center justify-center mb-4">
              <Trophy className="w-10 h-10 text-white" />
            </div>
            <CardTitle className="text-2xl">¡Sesión Completada!</CardTitle>
            <CardDescription className="text-base">
              Has terminado tu sesión de práctica deliberada
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-indigo-50 rounded-xl">
                <p className="text-3xl font-bold text-indigo-600">
                  {sessionStats.totalPoints}
                </p>
                <p className="text-sm text-indigo-700">Puntos ganados</p>
              </div>
              <div className="p-4 bg-emerald-50 rounded-xl">
                <p className="text-3xl font-bold text-emerald-600">
                  {sessionStats.correctAnswers}/{sampleExercises.length}
                </p>
                <p className="text-sm text-emerald-700">Correctas</p>
              </div>
              <div className="p-4 bg-purple-50 rounded-xl">
                <p className="text-3xl font-bold text-purple-600">
                  {Math.round(
                    (sessionStats.correctAnswers / sampleExercises.length) * 100
                  )}%
                </p>
                <p className="text-sm text-purple-700">Precisión</p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button variant="outline" onClick={startSession}>
                Nueva sesión
              </Button>
              <Button asChild>
                <Link href="/skills">Continuar aprendiendo</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!sessionStarted) {
    return (
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <Link
            href="/skills"
            className="inline-flex items-center text-sm text-slate-500 hover:text-slate-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-1" />
            Volver a rutas
          </Link>
          <h1 className="text-3xl font-bold text-slate-900">Práctica Deliberada</h1>
          <p className="text-slate-500 mt-1">
            Ejercicios personalizados con feedback de IA en tiempo real
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Quick Session */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer" onClick={startSession}>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Zap className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">
                    Sesión Rápida
                  </h3>
                  <p className="text-slate-500 text-sm mb-3">
                    5 ejercicios adaptados a tu nivel actual
                  </p>
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      15-20 min
                    </span>
                    <span className="flex items-center gap-1">
                      <Target className="w-4 h-4" />
                      5 ejercicios
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* AI Generated Session */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Sparkles className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">
                    Generada por IA
                  </h3>
                  <p className="text-slate-500 text-sm mb-3">
                    Ejercicios únicos creados para tus áreas de mejora
                  </p>
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      Variable
                    </span>
                    <Badge variant="gradient" className="text-xs">
                      Premium
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Weak Areas */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Brain className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">
                    Reforzar Debilidades
                  </h3>
                  <p className="text-slate-500 text-sm mb-3">
                    Enfocado en conceptos donde necesitas más práctica
                  </p>
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      20-30 min
                    </span>
                    <span className="flex items-center gap-1">
                      <Target className="w-4 h-4" />
                      Adaptativo
                    </span>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Review */}
          <Card className="hover:shadow-lg transition-shadow cursor-pointer">
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-gradient-to-br from-pink-500 to-rose-600 rounded-2xl flex items-center justify-center flex-shrink-0">
                  <Trophy className="w-7 h-7 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-semibold text-slate-900 mb-1">
                    Repaso Espaciado
                  </h3>
                  <p className="text-slate-500 text-sm mb-3">
                    Consolida conocimientos con ejercicios de repaso
                  </p>
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      10-15 min
                    </span>
                    <Badge variant="secondary" className="text-xs">
                      3 pendientes
                    </Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Session Header */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => setSessionStarted(false)}>
              <ArrowLeft className="w-4 h-4 mr-1" />
              Salir
            </Button>
            <Badge variant="secondary">
              Ejercicio {currentExerciseIndex + 1} de {sampleExercises.length}
            </Badge>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-sm text-slate-500">
              <Target className="w-4 h-4" />
              {sessionStats.totalPoints} pts
            </div>
            <div className="flex items-center gap-2 text-sm text-emerald-600">
              {sessionStats.correctAnswers} correctas
            </div>
          </div>
        </div>
        <Progress value={progress} variant="gradient" />
      </div>

      {/* Exercise */}
      {currentExercise && (
        <ExerciseViewer
          exercise={currentExercise}
          onComplete={handleExerciseComplete}
          onSkip={handleSkip}
          onHint={handleHint}
        />
      )}
    </div>
  )
}
