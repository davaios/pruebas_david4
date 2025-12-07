"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { useAuthStore } from "@/stores/auth-store"
import {
  Clock,
  Flame,
  Target,
  TrendingUp,
  ArrowRight,
  BookOpen,
  Brain,
  Zap,
  Calendar,
  Trophy,
  ChevronRight,
} from "lucide-react"

interface LearningPath {
  id: string
  title: string
  description: string
  progress: number
  totalHours: number
  completedHours: number
  nextSkill: string
}

export default function DashboardPage() {
  const { user } = useAuthStore()
  const [stats, setStats] = useState({
    totalHours: 24.5,
    currentStreak: 7,
    skillsCompleted: 3,
    weeklyGoal: 10,
    weeklyProgress: 6.5,
  })

  const [activePath, setActivePath] = useState<LearningPath | null>({
    id: "1",
    title: "Análisis de Datos con IA",
    description: "Domina el análisis de datos potenciado con inteligencia artificial",
    progress: 18,
    totalHours: 150,
    completedHours: 27,
    nextSkill: "Introducción a Pandas",
  })

  const [recentActivity] = useState([
    { id: 1, type: "exercise", title: "Variables y Tipos de Datos", score: 100, time: "Hace 2h" },
    { id: 2, type: "skill", title: "Fundamentos de Python", progress: 45, time: "Hace 1d" },
    { id: 3, type: "assessment", title: "Diagnóstico Cognitivo", completed: true, time: "Hace 3d" },
  ])

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return "Buenos días"
    if (hour < 18) return "Buenas tardes"
    return "Buenas noches"
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">
            {getGreeting()}, {user?.full_name?.split(" ")[0] || "Estudiante"}
          </h1>
          <p className="text-slate-500 mt-1">
            Continúa tu viaje hacia el dominio profesional
          </p>
        </div>
        <Button asChild>
          <Link href="/practice">
            <Zap className="w-4 h-4 mr-2" />
            Comenzar sesión
          </Link>
        </Button>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Horas de aprendizaje</p>
                <p className="text-2xl font-bold text-slate-900">{stats.totalHours}h</p>
              </div>
              <div className="h-12 w-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                <Clock className="h-6 w-6 text-indigo-600" />
              </div>
            </div>
            <div className="mt-3 flex items-center text-xs text-emerald-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              +4.5h esta semana
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Racha actual</p>
                <p className="text-2xl font-bold text-slate-900">{stats.currentStreak} días</p>
              </div>
              <div className="h-12 w-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <Flame className="h-6 w-6 text-orange-600" />
              </div>
            </div>
            <div className="mt-3 text-xs text-slate-500">
              Tu mejor racha: 12 días
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Skills completados</p>
                <p className="text-2xl font-bold text-slate-900">{stats.skillsCompleted}</p>
              </div>
              <div className="h-12 w-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                <Target className="h-6 w-6 text-emerald-600" />
              </div>
            </div>
            <div className="mt-3 text-xs text-slate-500">
              2 skills en progreso
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Meta semanal</p>
                <p className="text-2xl font-bold text-slate-900">
                  {stats.weeklyProgress}/{stats.weeklyGoal}h
                </p>
              </div>
              <div className="h-12 w-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Calendar className="h-6 w-6 text-purple-600" />
              </div>
            </div>
            <Progress
              value={(stats.weeklyProgress / stats.weeklyGoal) * 100}
              className="mt-3"
              variant="gradient"
              size="sm"
            />
          </CardContent>
        </Card>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Learning Path */}
        <div className="lg:col-span-2 space-y-6">
          {activePath ? (
            <Card className="overflow-hidden">
              <div className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-6 text-white">
                <div className="flex items-start justify-between">
                  <div>
                    <Badge className="bg-white/20 text-white border-0 mb-3">
                      Ruta activa
                    </Badge>
                    <h2 className="text-2xl font-bold">{activePath.title}</h2>
                    <p className="text-white/80 mt-1">{activePath.description}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-3xl font-bold">{activePath.progress}%</div>
                    <div className="text-sm text-white/70">completado</div>
                  </div>
                </div>
                <Progress
                  value={activePath.progress}
                  className="mt-4 bg-white/20"
                  indicatorClassName="bg-white"
                />
                <div className="mt-4 flex items-center justify-between text-sm">
                  <span className="text-white/70">
                    {activePath.completedHours}h de {activePath.totalHours}h totales
                  </span>
                  <span className="text-white/70">
                    ~{Math.round(activePath.totalHours - activePath.completedHours)}h restantes
                  </span>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-500">Siguiente habilidad</p>
                    <p className="font-medium text-slate-900">{activePath.nextSkill}</p>
                  </div>
                  <Button asChild>
                    <Link href="/skills">
                      Continuar
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ) : (
            <Card className="p-8 text-center">
              <BookOpen className="h-12 w-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900">
                No tienes una ruta activa
              </h3>
              <p className="text-slate-500 mt-1 mb-4">
                Comienza tu primera ruta de aprendizaje acelerado
              </p>
              <Button asChild>
                <Link href="/skills">Explorar rutas</Link>
              </Button>
            </Card>
          )}

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Link href="/assessment" className="group">
              <Card className="h-full hover:shadow-md transition-all duration-200 hover:border-indigo-200">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="h-10 w-10 bg-indigo-100 rounded-lg flex items-center justify-center group-hover:bg-indigo-200 transition-colors">
                    <Brain className="h-5 w-5 text-indigo-600" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">Diagnóstico</p>
                    <p className="text-xs text-slate-500">Conoce tu perfil</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-300 ml-auto group-hover:text-indigo-500 transition-colors" />
                </CardContent>
              </Card>
            </Link>

            <Link href="/practice" className="group">
              <Card className="h-full hover:shadow-md transition-all duration-200 hover:border-purple-200">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="h-10 w-10 bg-purple-100 rounded-lg flex items-center justify-center group-hover:bg-purple-200 transition-colors">
                    <Zap className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">Práctica</p>
                    <p className="text-xs text-slate-500">Ejercicios con IA</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-300 ml-auto group-hover:text-purple-500 transition-colors" />
                </CardContent>
              </Card>
            </Link>

            <Link href="/certificates" className="group">
              <Card className="h-full hover:shadow-md transition-all duration-200 hover:border-emerald-200">
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="h-10 w-10 bg-emerald-100 rounded-lg flex items-center justify-center group-hover:bg-emerald-200 transition-colors">
                    <Trophy className="h-5 w-5 text-emerald-600" />
                  </div>
                  <div>
                    <p className="font-medium text-slate-900">Certificados</p>
                    <p className="text-xs text-slate-500">Tus logros</p>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-300 ml-auto group-hover:text-emerald-500 transition-colors" />
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Actividad reciente</CardTitle>
              <CardDescription>Tu progreso de los últimos días</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {recentActivity.map((activity) => (
                <div
                  key={activity.id}
                  className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div
                    className={`h-8 w-8 rounded-lg flex items-center justify-center ${
                      activity.type === "exercise"
                        ? "bg-emerald-100"
                        : activity.type === "skill"
                        ? "bg-indigo-100"
                        : "bg-purple-100"
                    }`}
                  >
                    {activity.type === "exercise" ? (
                      <Target className="h-4 w-4 text-emerald-600" />
                    ) : activity.type === "skill" ? (
                      <BookOpen className="h-4 w-4 text-indigo-600" />
                    ) : (
                      <Brain className="h-4 w-4 text-purple-600" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-slate-900 truncate">
                      {activity.title}
                    </p>
                    <p className="text-xs text-slate-500">
                      {activity.type === "exercise" && `Puntuación: ${activity.score}%`}
                      {activity.type === "skill" && `Progreso: ${activity.progress}%`}
                      {activity.type === "assessment" && "Completado"}
                    </p>
                  </div>
                  <span className="text-xs text-slate-400">{activity.time}</span>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Learning Tips */}
          <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-amber-100">
            <CardContent className="p-5">
              <div className="flex items-start gap-3">
                <div className="h-8 w-8 bg-amber-100 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Zap className="h-4 w-4 text-amber-600" />
                </div>
                <div>
                  <p className="font-medium text-amber-900">Tip del día</p>
                  <p className="text-sm text-amber-700 mt-1">
                    La práctica espaciada aumenta la retención un 200%. Intenta repasar
                    lo aprendido cada 24-48 horas.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
