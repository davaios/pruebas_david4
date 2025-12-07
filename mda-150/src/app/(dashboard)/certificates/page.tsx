"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Award,
  Download,
  Share2,
  ExternalLink,
  Calendar,
  Clock,
  Trophy,
  CheckCircle2,
  Lock,
} from "lucide-react"
import { useAuthStore } from "@/stores/auth-store"

interface Certificate {
  id: string
  title: string
  description: string
  learningPath: string
  issuedAt: string
  totalHours: number
  skills: string[]
  score: number
  verificationUrl: string
}

const earnedCertificates: Certificate[] = [
  {
    id: "1",
    title: "Fundamentos de Python para Datos",
    description:
      "Certificación que acredita el dominio de los conceptos fundamentales de Python aplicados al análisis de datos",
    learningPath: "Análisis de Datos con IA",
    issuedAt: "2024-12-01",
    totalHours: 15,
    skills: ["Variables y tipos", "Estructuras de datos", "Funciones", "Módulos"],
    score: 92,
    verificationUrl: "https://mda-150.com/verify/abc123",
  },
]

const inProgressCertificates = [
  {
    id: "2",
    title: "Análisis de Datos con IA",
    description: "Certificación completa en análisis de datos potenciado con inteligencia artificial",
    progress: 18,
    totalSkills: 12,
    completedSkills: 3,
    estimatedCompletion: "8 semanas",
  },
]

const availableCertificates = [
  {
    id: "3",
    title: "Desarrollo Web Full Stack con IA",
    description: "Domina el desarrollo web moderno con integración de IA generativa",
    totalHours: 180,
    skills: 15,
    enrolledCount: 890,
  },
  {
    id: "4",
    title: "Product Management con IA",
    description: "Herramientas de IA para product managers",
    totalHours: 120,
    skills: 10,
    enrolledCount: 650,
  },
]

export default function CertificatesPage() {
  const { user } = useAuthStore()
  const [selectedCertificate, setSelectedCertificate] = useState<Certificate | null>(
    earnedCertificates[0] || null
  )

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("es-ES", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-slate-900">Certificados</h1>
        <p className="text-slate-500 mt-1">
          Tus credenciales verificables de aprendizaje
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 bg-amber-100 rounded-xl flex items-center justify-center">
                <Trophy className="h-6 w-6 text-amber-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {earnedCertificates.length}
                </p>
                <p className="text-sm text-slate-500">Certificados obtenidos</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 bg-indigo-100 rounded-xl flex items-center justify-center">
                <Clock className="h-6 w-6 text-indigo-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {earnedCertificates.reduce((sum, c) => sum + c.totalHours, 0)}h
                </p>
                <p className="text-sm text-slate-500">Horas certificadas</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center gap-4">
              <div className="h-12 w-12 bg-purple-100 rounded-xl flex items-center justify-center">
                <Award className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-slate-900">
                  {inProgressCertificates.length}
                </p>
                <p className="text-sm text-slate-500">En progreso</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Earned Certificates */}
      {earnedCertificates.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-slate-900 mb-4">
            Certificados Obtenidos
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Certificate List */}
            <div className="space-y-4">
              {earnedCertificates.map((cert) => (
                <Card
                  key={cert.id}
                  className={`cursor-pointer transition-all duration-200 ${
                    selectedCertificate?.id === cert.id
                      ? "ring-2 ring-indigo-500 shadow-lg"
                      : "hover:shadow-md"
                  }`}
                  onClick={() => setSelectedCertificate(cert)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-start gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Award className="w-8 h-8 text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-slate-900">{cert.title}</h3>
                        <p className="text-sm text-slate-500 mt-1">{cert.learningPath}</p>
                        <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
                          <span className="flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {formatDate(cert.issuedAt)}
                          </span>
                          <span className="flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            {cert.totalHours}h
                          </span>
                          <Badge variant="success" className="text-xs">
                            {cert.score}%
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Certificate Detail */}
            {selectedCertificate && (
              <Card className="h-fit">
                <div className="bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 p-6 text-white rounded-t-xl">
                  <div className="flex items-center justify-between mb-4">
                    <Badge className="bg-white/20 text-white border-0">
                      Certificado MDA-150
                    </Badge>
                    <Award className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{selectedCertificate.title}</h3>
                  <p className="text-white/80 text-sm">
                    {selectedCertificate.description}
                  </p>
                </div>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <p className="text-sm text-slate-500 mb-1">Otorgado a</p>
                    <p className="font-medium text-slate-900">
                      {user?.full_name || "Usuario"}
                    </p>
                  </div>

                  <div>
                    <p className="text-sm text-slate-500 mb-2">Habilidades certificadas</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedCertificate.skills.map((skill) => (
                        <Badge key={skill} variant="secondary">
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 pt-2">
                    <div>
                      <p className="text-sm text-slate-500">Fecha de emisión</p>
                      <p className="font-medium text-slate-900">
                        {formatDate(selectedCertificate.issuedAt)}
                      </p>
                    </div>
                    <div>
                      <p className="text-sm text-slate-500">Puntuación</p>
                      <p className="font-medium text-slate-900">
                        {selectedCertificate.score}%
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-3 pt-4 border-t">
                    <Button className="flex-1">
                      <Download className="w-4 h-4 mr-2" />
                      Descargar PDF
                    </Button>
                    <Button variant="outline">
                      <Share2 className="w-4 h-4 mr-2" />
                      Compartir
                    </Button>
                    <Button variant="outline" size="icon">
                      <ExternalLink className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      )}

      {/* In Progress */}
      {inProgressCertificates.length > 0 && (
        <div>
          <h2 className="text-xl font-semibold text-slate-900 mb-4">En Progreso</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {inProgressCertificates.map((cert) => (
              <Card key={cert.id}>
                <CardContent className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 bg-indigo-100 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Clock className="w-7 h-7 text-indigo-600" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900">{cert.title}</h3>
                      <p className="text-sm text-slate-500 mt-1">{cert.description}</p>
                      <div className="mt-3">
                        <div className="flex items-center justify-between text-sm mb-1">
                          <span className="text-slate-500">
                            {cert.completedSkills} de {cert.totalSkills} skills
                          </span>
                          <span className="font-medium text-indigo-600">{cert.progress}%</span>
                        </div>
                        <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full transition-all duration-500"
                            style={{ width: `${cert.progress}%` }}
                          />
                        </div>
                      </div>
                      <p className="text-xs text-slate-400 mt-2">
                        Estimado: {cert.estimatedCompletion}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Available Certificates */}
      <div>
        <h2 className="text-xl font-semibold text-slate-900 mb-4">
          Certificaciones Disponibles
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {availableCertificates.map((cert) => (
            <Card key={cert.id} className="hover:shadow-md transition-shadow">
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-slate-100 rounded-xl flex items-center justify-center flex-shrink-0">
                    <Lock className="w-6 h-6 text-slate-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-slate-900">{cert.title}</h3>
                    <p className="text-sm text-slate-500 mt-1">{cert.description}</p>
                    <div className="flex items-center gap-4 mt-3 text-xs text-slate-400">
                      <span>{cert.totalHours}h</span>
                      <span>{cert.skills} skills</span>
                      <span>{cert.enrolledCount} estudiantes</span>
                    </div>
                  </div>
                </div>
                <Button variant="outline" className="w-full mt-4">
                  Ver detalles
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
