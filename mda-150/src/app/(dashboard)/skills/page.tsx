"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { SkillGraph } from "@/components/skills/skill-graph"
import { useLearningStore } from "@/stores/learning-store"
import {
  BookOpen,
  Clock,
  Users,
  TrendingUp,
  ArrowRight,
  Star,
  Filter,
} from "lucide-react"
import type { SkillNode, SkillGraph as SkillGraphType } from "@/types"

// Sample data for learning paths
const sampleLearningPaths = [
  {
    id: "1",
    title: "Análisis de Datos con IA",
    description: "Domina el análisis de datos potenciado con inteligencia artificial",
    thumbnail: "/images/data-analysis.jpg",
    estimatedHours: 150,
    difficulty: 2,
    category: "Data Science",
    tags: ["python", "machine-learning", "data-analysis"],
    enrolledCount: 1250,
    rating: 4.8,
    progress: 18,
    isEnrolled: true,
  },
  {
    id: "2",
    title: "Desarrollo Web Full Stack con IA",
    description: "Crea aplicaciones web modernas integrando capacidades de IA generativa",
    thumbnail: "/images/web-dev.jpg",
    estimatedHours: 180,
    difficulty: 3,
    category: "Web Development",
    tags: ["react", "nodejs", "typescript"],
    enrolledCount: 890,
    rating: 4.7,
    progress: 0,
    isEnrolled: false,
  },
  {
    id: "3",
    title: "Product Management con IA",
    description: "Transforma tu carrera dominando las herramientas de IA para PMs",
    thumbnail: "/images/product.jpg",
    estimatedHours: 120,
    difficulty: 2,
    category: "Business",
    tags: ["product-management", "analytics", "strategy"],
    enrolledCount: 650,
    rating: 4.9,
    progress: 0,
    isEnrolled: false,
  },
]

// Sample skill graph for "Análisis de Datos con IA"
const sampleSkillGraph: SkillGraphType = {
  nodes: [
    {
      id: "1",
      title: "Fundamentos de Python",
      description: "Aprende los conceptos esenciales de Python orientados al análisis de datos",
      status: "completed",
      progress: 100,
      estimatedHours: 15,
      difficulty: 1,
      position: { x: 100, y: 100 },
      prerequisites: [],
      children: ["2", "6"],
    },
    {
      id: "2",
      title: "Introducción a Pandas",
      description: "Domina Pandas para manipulación y análisis de datos tabulares",
      status: "in_progress",
      progress: 45,
      estimatedHours: 12,
      difficulty: 1,
      position: { x: 250, y: 100 },
      prerequisites: ["1"],
      children: ["3", "4"],
    },
    {
      id: "3",
      title: "Visualización con Matplotlib",
      description: "Crea visualizaciones impactantes para comunicar insights",
      status: "available",
      progress: 0,
      estimatedHours: 10,
      difficulty: 1,
      position: { x: 400, y: 100 },
      prerequisites: ["2"],
      children: ["4"],
    },
    {
      id: "4",
      title: "Análisis Exploratorio (EDA)",
      description: "Técnicas sistemáticas para explorar y entender conjuntos de datos",
      status: "locked",
      progress: 0,
      estimatedHours: 15,
      difficulty: 2,
      position: { x: 325, y: 220 },
      prerequisites: ["2", "3"],
      children: ["5", "7"],
    },
    {
      id: "5",
      title: "Estadística para Data Science",
      description: "Fundamentos estadísticos para interpretar datos",
      status: "locked",
      progress: 0,
      estimatedHours: 12,
      difficulty: 2,
      position: { x: 175, y: 220 },
      prerequisites: ["4"],
      children: ["7"],
    },
    {
      id: "6",
      title: "SQL para Análisis",
      description: "Domina SQL para extraer datos desde bases de datos",
      status: "available",
      progress: 0,
      estimatedHours: 10,
      difficulty: 2,
      position: { x: 475, y: 220 },
      prerequisites: ["1"],
      children: ["10"],
    },
    {
      id: "7",
      title: "Machine Learning Fundamentals",
      description: "Introducción a algoritmos de machine learning",
      status: "locked",
      progress: 0,
      estimatedHours: 20,
      difficulty: 3,
      position: { x: 250, y: 340 },
      prerequisites: ["4", "5"],
      children: ["8", "9"],
    },
    {
      id: "8",
      title: "Feature Engineering con IA",
      description: "Técnicas avanzadas para crear features usando IA",
      status: "locked",
      progress: 0,
      estimatedHours: 12,
      difficulty: 3,
      position: { x: 400, y: 340 },
      prerequisites: ["7"],
      children: ["10"],
    },
    {
      id: "9",
      title: "Análisis de Texto con LLMs",
      description: "Aprovecha los LLMs para extraer insights de texto",
      status: "locked",
      progress: 0,
      estimatedHours: 15,
      difficulty: 3,
      position: { x: 100, y: 340 },
      prerequisites: ["7"],
      children: ["12"],
    },
    {
      id: "10",
      title: "Pipelines de Datos",
      description: "Construye pipelines ETL robustos",
      status: "locked",
      progress: 0,
      estimatedHours: 15,
      difficulty: 4,
      position: { x: 325, y: 460 },
      prerequisites: ["6", "8"],
      children: ["12"],
    },
    {
      id: "11",
      title: "Dashboards Interactivos",
      description: "Crea dashboards dinámicos para comunicar resultados",
      status: "locked",
      progress: 0,
      estimatedHours: 10,
      difficulty: 3,
      position: { x: 175, y: 460 },
      prerequisites: ["3", "4"],
      children: ["12"],
    },
    {
      id: "12",
      title: "Proyecto Capstone",
      description: "Aplica todo lo aprendido en un proyecto real",
      status: "locked",
      progress: 0,
      estimatedHours: 24,
      difficulty: 4,
      position: { x: 250, y: 580 },
      prerequisites: ["9", "10", "11"],
      children: [],
    },
  ],
  edges: [
    { source: "1", target: "2", type: "prerequisite" },
    { source: "1", target: "6", type: "prerequisite" },
    { source: "2", target: "3", type: "prerequisite" },
    { source: "2", target: "4", type: "prerequisite" },
    { source: "3", target: "4", type: "prerequisite" },
    { source: "4", target: "5", type: "prerequisite" },
    { source: "4", target: "7", type: "prerequisite" },
    { source: "5", target: "7", type: "prerequisite" },
    { source: "6", target: "10", type: "prerequisite" },
    { source: "7", target: "8", type: "prerequisite" },
    { source: "7", target: "9", type: "prerequisite" },
    { source: "8", target: "10", type: "prerequisite" },
    { source: "3", target: "11", type: "recommended" },
    { source: "4", target: "11", type: "prerequisite" },
    { source: "9", target: "12", type: "prerequisite" },
    { source: "10", target: "12", type: "prerequisite" },
    { source: "11", target: "12", type: "prerequisite" },
  ],
}

export default function SkillsPage() {
  const router = useRouter()
  const { setSkillGraph, selectSkill, setActivePath, activePathId } = useLearningStore()
  const [selectedPath, setSelectedPath] = useState(sampleLearningPaths[0])
  const [activeTab, setActiveTab] = useState("enrolled")

  useEffect(() => {
    setSkillGraph(sampleSkillGraph)
    setActivePath(selectedPath.id)
  }, [setSkillGraph, setActivePath, selectedPath.id])

  const handleSelectSkill = (skill: SkillNode) => {
    selectSkill(skill)
  }

  const handleStartSkill = (skillId: string) => {
    router.push(`/practice?skill=${skillId}`)
  }

  const handleEnroll = (pathId: string) => {
    // Handle enrollment logic
    console.log("Enrolling in path:", pathId)
  }

  const enrolledPaths = sampleLearningPaths.filter((p) => p.isEnrolled)
  const explorePaths = sampleLearningPaths.filter((p) => !p.isEnrolled)

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Rutas de Aprendizaje</h1>
        <p className="text-slate-500 mt-1">
          Explora y domina competencias profesionales con nuestras rutas estructuradas
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList>
          <TabsTrigger value="enrolled">Mis rutas ({enrolledPaths.length})</TabsTrigger>
          <TabsTrigger value="explore">Explorar</TabsTrigger>
        </TabsList>

        <TabsContent value="enrolled" className="space-y-6 mt-6">
          {enrolledPaths.length > 0 ? (
            <>
              {/* Active Path Selector */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {enrolledPaths.map((path) => (
                  <Card
                    key={path.id}
                    className={`cursor-pointer transition-all duration-200 ${
                      selectedPath.id === path.id
                        ? "ring-2 ring-indigo-500 shadow-lg"
                        : "hover:shadow-md"
                    }`}
                    onClick={() => setSelectedPath(path)}
                  >
                    <CardContent className="p-4">
                      <div className="flex items-start justify-between mb-3">
                        <Badge variant="secondary">{path.category}</Badge>
                        <div className="flex items-center gap-1 text-amber-500">
                          <Star className="w-4 h-4 fill-current" />
                          <span className="text-sm font-medium">{path.rating}</span>
                        </div>
                      </div>
                      <h3 className="font-semibold text-slate-900 mb-1">{path.title}</h3>
                      <div className="flex items-center justify-between text-sm text-slate-500 mb-3">
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {path.estimatedHours}h
                        </span>
                        <span>{path.progress}% completado</span>
                      </div>
                      <Progress value={path.progress} variant="gradient" size="sm" />
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Skill Graph for Selected Path */}
              <div>
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h2 className="text-xl font-semibold text-slate-900">
                      {selectedPath.title}
                    </h2>
                    <p className="text-slate-500">{selectedPath.description}</p>
                  </div>
                  <Button>
                    Continuar aprendiendo
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                </div>
                <SkillGraph
                  graph={sampleSkillGraph}
                  onSelectSkill={handleSelectSkill}
                  onStartSkill={handleStartSkill}
                />
              </div>
            </>
          ) : (
            <Card className="p-8 text-center">
              <BookOpen className="w-12 h-12 text-slate-300 mx-auto mb-4" />
              <h3 className="text-lg font-medium text-slate-900">
                No estás inscrito en ninguna ruta
              </h3>
              <p className="text-slate-500 mt-1 mb-4">
                Explora nuestro catálogo y comienza tu viaje de aprendizaje
              </p>
              <Button onClick={() => setActiveTab("explore")}>Explorar rutas</Button>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="explore" className="space-y-6 mt-6">
          {/* Filters */}
          <div className="flex items-center gap-4">
            <Button variant="outline" size="sm">
              <Filter className="w-4 h-4 mr-2" />
              Filtros
            </Button>
            <Badge variant="secondary">Todas las categorías</Badge>
          </div>

          {/* Path Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {sampleLearningPaths.map((path) => (
              <Card key={path.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <div className="h-32 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
                  <BookOpen className="w-12 h-12 text-white/50" />
                </div>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="secondary">{path.category}</Badge>
                    <div className="flex items-center gap-1 text-amber-500">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="text-sm font-medium">{path.rating}</span>
                    </div>
                  </div>
                  <CardTitle className="text-lg">{path.title}</CardTitle>
                  <CardDescription>{path.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-4 text-sm text-slate-500 mb-4">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {path.estimatedHours}h
                    </span>
                    <span className="flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {path.enrolledCount.toLocaleString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      Nivel {path.difficulty}
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {path.tags.slice(0, 3).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  {path.isEnrolled ? (
                    <Button className="w-full" variant="outline">
                      Continuar ({path.progress}%)
                    </Button>
                  ) : (
                    <Button
                      className="w-full"
                      onClick={() => handleEnroll(path.id)}
                    >
                      Inscribirse
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
