"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts"
import {
  Clock,
  Target,
  TrendingUp,
  Trophy,
  Brain,
  Flame,
  Calendar,
  BookOpen,
  Zap,
} from "lucide-react"

// Sample data
const weeklyProgress = [
  { day: "Lun", hours: 1.5, exercises: 8 },
  { day: "Mar", hours: 2.0, exercises: 12 },
  { day: "Mié", hours: 1.0, exercises: 5 },
  { day: "Jue", hours: 2.5, exercises: 15 },
  { day: "Vie", hours: 1.8, exercises: 10 },
  { day: "Sáb", hours: 3.0, exercises: 18 },
  { day: "Dom", hours: 0.5, exercises: 3 },
]

const monthlySkillProgress = [
  { name: "Semana 1", completed: 2, inProgress: 3 },
  { name: "Semana 2", completed: 4, inProgress: 2 },
  { name: "Semana 3", completed: 7, inProgress: 4 },
  { name: "Semana 4", completed: 10, inProgress: 3 },
]

const skillDistribution = [
  { name: "Python", value: 35, color: "#6366f1" },
  { name: "Pandas", value: 25, color: "#8b5cf6" },
  { name: "Visualización", value: 20, color: "#a855f7" },
  { name: "SQL", value: 10, color: "#d946ef" },
  { name: "ML", value: 10, color: "#ec4899" },
]

const recentAchievements = [
  {
    id: 1,
    title: "Primera Ruta Iniciada",
    description: "Comenzaste tu viaje de aprendizaje",
    date: "Hace 2 semanas",
    icon: "🚀",
  },
  {
    id: 2,
    title: "Racha de 7 días",
    description: "Mantuviste consistencia durante una semana",
    date: "Hace 3 días",
    icon: "🔥",
  },
  {
    id: 3,
    title: "Primer Skill Completado",
    description: "Dominaste Fundamentos de Python",
    date: "Ayer",
    icon: "✅",
  },
]

export default function ProgressPage() {
  const [timeRange, setTimeRange] = useState("week")

  const totalHoursThisWeek = weeklyProgress.reduce((sum, day) => sum + day.hours, 0)
  const totalExercisesThisWeek = weeklyProgress.reduce((sum, day) => sum + day.exercises, 0)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Tu Progreso</h1>
        <p className="text-slate-500 mt-1">
          Visualiza tu avance y métricas de aprendizaje
        </p>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Esta semana</p>
                <p className="text-2xl font-bold text-slate-900">
                  {totalHoursThisWeek.toFixed(1)}h
                </p>
              </div>
              <div className="h-12 w-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                <Clock className="h-6 w-6 text-indigo-600" />
              </div>
            </div>
            <div className="mt-3 flex items-center text-xs text-emerald-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              +23% vs semana anterior
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Ejercicios</p>
                <p className="text-2xl font-bold text-slate-900">
                  {totalExercisesThisWeek}
                </p>
              </div>
              <div className="h-12 w-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Target className="h-6 w-6 text-purple-600" />
              </div>
            </div>
            <div className="mt-3 flex items-center text-xs text-emerald-600">
              <TrendingUp className="h-3 w-3 mr-1" />
              85% precisión
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Racha actual</p>
                <p className="text-2xl font-bold text-slate-900">7 días</p>
              </div>
              <div className="h-12 w-12 bg-orange-100 rounded-xl flex items-center justify-center">
                <Flame className="h-6 w-6 text-orange-600" />
              </div>
            </div>
            <div className="mt-3 text-xs text-slate-500">Mejor racha: 12 días</div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500">Skills dominados</p>
                <p className="text-2xl font-bold text-slate-900">3 / 12</p>
              </div>
              <div className="h-12 w-12 bg-emerald-100 rounded-xl flex items-center justify-center">
                <Trophy className="h-6 w-6 text-emerald-600" />
              </div>
            </div>
            <Progress value={25} className="mt-3" variant="success" size="sm" />
          </CardContent>
        </Card>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Activity Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Actividad Semanal</CardTitle>
            <CardDescription>Horas de estudio por día</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={weeklyProgress}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="day" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "white",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                  }}
                />
                <Bar dataKey="hours" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Skill Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Distribución por Tema</CardTitle>
            <CardDescription>Tiempo dedicado a cada área</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center">
              <ResponsiveContainer width="100%" height={250}>
                <PieChart>
                  <Pie
                    data={skillDistribution}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {skillDistribution.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="flex flex-wrap justify-center gap-4 mt-4">
              {skillDistribution.map((item) => (
                <div key={item.name} className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: item.color }}
                  />
                  <span className="text-sm text-slate-600">{item.name}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Monthly Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Progreso Mensual</CardTitle>
            <CardDescription>Skills completados vs en progreso</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={monthlySkillProgress}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} />
                <YAxis stroke="#94a3b8" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    background: "white",
                    border: "1px solid #e2e8f0",
                    borderRadius: "8px",
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="completed"
                  stroke="#10b981"
                  strokeWidth={2}
                  dot={{ fill: "#10b981" }}
                />
                <Line
                  type="monotone"
                  dataKey="inProgress"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  dot={{ fill: "#f59e0b" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Recent Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Logros Recientes</CardTitle>
            <CardDescription>Tus últimos hitos alcanzados</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentAchievements.map((achievement) => (
                <div
                  key={achievement.id}
                  className="flex items-start gap-4 p-3 rounded-lg hover:bg-slate-50 transition-colors"
                >
                  <div className="text-2xl">{achievement.icon}</div>
                  <div className="flex-1">
                    <h4 className="font-medium text-slate-900">{achievement.title}</h4>
                    <p className="text-sm text-slate-500">{achievement.description}</p>
                  </div>
                  <span className="text-xs text-slate-400">{achievement.date}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Learning Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg flex items-center gap-2">
            <Brain className="w-5 h-5 text-indigo-600" />
            Insights de Aprendizaje
          </CardTitle>
          <CardDescription>
            Recomendaciones basadas en tu rendimiento
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-indigo-50 rounded-xl">
              <h4 className="font-medium text-indigo-900 mb-2">Mejor momento</h4>
              <p className="text-sm text-indigo-700">
                Tu rendimiento es 23% mejor en las mañanas (8-11 AM). Intenta programar
                sesiones en este horario.
              </p>
            </div>
            <div className="p-4 bg-emerald-50 rounded-xl">
              <h4 className="font-medium text-emerald-900 mb-2">Fortaleza detectada</h4>
              <p className="text-sm text-emerald-700">
                Destacas en ejercicios de código. Tu precisión es 92% en coding vs 78%
                en teoría.
              </p>
            </div>
            <div className="p-4 bg-amber-50 rounded-xl">
              <h4 className="font-medium text-amber-900 mb-2">Área de mejora</h4>
              <p className="text-sm text-amber-700">
                Los conceptos de estadística necesitan refuerzo. Recomendamos dedicar
                20 min adicionales.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
