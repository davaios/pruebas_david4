"use client"

import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Eye,
  Ear,
  Hand,
  BookOpen,
  Brain,
  Sparkles,
  ArrowRight,
  Clock,
  Target,
  TrendingUp,
  CheckCircle2,
  AlertCircle,
} from "lucide-react"
import type { CognitiveProfile } from "@/types"
import Link from "next/link"

interface AssessmentResultsProps {
  profile: CognitiveProfile
  onContinue: () => void
}

export function AssessmentResults({ profile, onContinue }: AssessmentResultsProps) {
  const getStyleInfo = (style: CognitiveProfile["style"]) => {
    const styles = {
      visual: {
        name: "Visual",
        icon: Eye,
        color: "indigo",
        description:
          "Aprendes mejor a través de imágenes, diagramas, gráficos y representaciones visuales. Tu cerebro procesa la información de forma espacial.",
        tips: [
          "Usa mapas mentales y diagramas de flujo",
          "Crea tarjetas visuales con colores",
          "Busca videos y tutoriales gráficos",
          "Organiza información en tablas y esquemas",
        ],
      },
      auditory: {
        name: "Auditivo",
        icon: Ear,
        color: "purple",
        description:
          "Aprendes mejor escuchando explicaciones, participando en discusiones y a través de contenido de audio. La información verbal es tu fuerte.",
        tips: [
          "Escucha podcasts y audiolibros",
          "Graba tus propias explicaciones",
          "Participa en discusiones grupales",
          "Lee el material en voz alta",
        ],
      },
      kinesthetic: {
        name: "Kinestésico",
        icon: Hand,
        color: "emerald",
        description:
          "Aprendes mejor a través de la práctica y la experiencia directa. Necesitas interactuar físicamente con el material para comprenderlo.",
        tips: [
          "Realiza ejercicios prácticos frecuentes",
          "Toma descansos activos entre sesiones",
          "Usa simuladores y entornos interactivos",
          "Construye proyectos reales mientras aprendes",
        ],
      },
      reading_writing: {
        name: "Lectura/Escritura",
        icon: BookOpen,
        color: "amber",
        description:
          "Aprendes mejor a través de la lectura y escritura. Procesas información de forma efectiva cuando está en formato textual.",
        tips: [
          "Toma notas detalladas durante el estudio",
          "Reescribe conceptos con tus palabras",
          "Crea resúmenes y guías de estudio",
          "Mantén un diario de aprendizaje",
        ],
      },
      mixed: {
        name: "Mixto/Multimodal",
        icon: Brain,
        color: "pink",
        description:
          "Tienes un estilo de aprendizaje versátil que combina múltiples modalidades. Puedes adaptarte a diferentes formatos de contenido.",
        tips: [
          "Varía los formatos de estudio",
          "Combina lectura con práctica",
          "Alterna entre contenido visual y auditivo",
          "Experimenta para descubrir qué funciona mejor",
        ],
      },
    }
    return styles[style]
  }

  const styleInfo = getStyleInfo(profile.style)
  const StyleIcon = styleInfo.icon

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 },
  }

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="max-w-3xl mx-auto space-y-6"
    >
      {/* Header */}
      <motion.div variants={item} className="text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl mb-4">
          <Sparkles className="w-10 h-10 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-slate-900">Tu Perfil Cognitivo</h1>
        <p className="text-slate-500 mt-2">
          Hemos analizado tus respuestas para crear tu experiencia de aprendizaje personalizada
        </p>
      </motion.div>

      {/* Main Style Card */}
      <motion.div variants={item}>
        <Card className={`border-2 border-${styleInfo.color}-200 bg-gradient-to-br from-${styleInfo.color}-50 to-white`}>
          <CardHeader>
            <div className="flex items-center justify-between">
              <Badge className={`bg-${styleInfo.color}-100 text-${styleInfo.color}-700 border-0`}>
                Estilo Predominante
              </Badge>
              <div className={`w-12 h-12 bg-${styleInfo.color}-100 rounded-xl flex items-center justify-center`}>
                <StyleIcon className={`w-6 h-6 text-${styleInfo.color}-600`} />
              </div>
            </div>
            <CardTitle className="text-2xl mt-2">{styleInfo.name}</CardTitle>
            <CardDescription className="text-base">
              {styleInfo.description}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <h4 className="font-medium text-slate-900 mb-3">Recomendaciones personalizadas:</h4>
            <ul className="space-y-2">
              {styleInfo.tips.map((tip, index) => (
                <li key={index} className="flex items-start gap-2">
                  <CheckCircle2 className={`w-5 h-5 text-${styleInfo.color}-500 flex-shrink-0 mt-0.5`} />
                  <span className="text-slate-600">{tip}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </motion.div>

      {/* Stats Grid */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-indigo-100 rounded-lg flex items-center justify-center">
                <Clock className="w-5 h-5 text-indigo-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Sesión óptima</p>
                <p className="text-xl font-bold text-slate-900">
                  {profile.preferredSessionLength} min
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center">
                <Target className="w-5 h-5 text-emerald-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Dificultad inicial</p>
                <p className="text-xl font-bold text-slate-900">
                  {Math.round(profile.optimalDifficulty * 100)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-slate-500">Retención estimada</p>
                <p className="text-xl font-bold text-slate-900">
                  {Math.round(profile.retentionRate * 100)}%
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </motion.div>

      {/* Strengths & Weaknesses */}
      <motion.div variants={item} className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-500" />
              Fortalezas
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {profile.strengths.map((strength, index) => (
                <li key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                  <span className="text-slate-600">{strength}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-lg flex items-center gap-2">
              <AlertCircle className="w-5 h-5 text-amber-500" />
              Áreas de mejora
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {profile.weaknesses.map((weakness, index) => (
                <li key={index} className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-amber-500 rounded-full" />
                  <span className="text-slate-600">{weakness}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </motion.div>

      {/* CTA */}
      <motion.div variants={item} className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
        <Button variant="outline" asChild>
          <Link href="/dashboard">Volver al Dashboard</Link>
        </Button>
        <Button onClick={onContinue} size="lg">
          Explorar Rutas de Aprendizaje
          <ArrowRight className="w-4 h-4 ml-2" />
        </Button>
      </motion.div>
    </motion.div>
  )
}
