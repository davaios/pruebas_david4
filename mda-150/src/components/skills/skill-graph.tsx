"use client"

import { useState, useCallback, useMemo } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import {
  Lock,
  Play,
  CheckCircle2,
  Star,
  Clock,
  Target,
  ChevronRight,
  Zap,
} from "lucide-react"
import type { SkillNode, SkillGraph as SkillGraphType } from "@/types"

interface SkillGraphProps {
  graph: SkillGraphType
  onSelectSkill: (skill: SkillNode) => void
  onStartSkill: (skillId: string) => void
}

export function SkillGraph({ graph, onSelectSkill, onStartSkill }: SkillGraphProps) {
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null)
  const [hoveredSkillId, setHoveredSkillId] = useState<string | null>(null)

  const selectedSkill = useMemo(
    () => graph.nodes.find((n) => n.id === selectedSkillId),
    [graph.nodes, selectedSkillId]
  )

  const getStatusConfig = (status: SkillNode["status"]) => {
    const configs = {
      locked: {
        bgColor: "bg-slate-100",
        borderColor: "border-slate-200",
        textColor: "text-slate-400",
        icon: Lock,
        label: "Bloqueado",
      },
      available: {
        bgColor: "bg-indigo-50",
        borderColor: "border-indigo-200",
        textColor: "text-indigo-600",
        icon: Play,
        label: "Disponible",
      },
      in_progress: {
        bgColor: "bg-amber-50",
        borderColor: "border-amber-300",
        textColor: "text-amber-600",
        icon: Zap,
        label: "En progreso",
      },
      completed: {
        bgColor: "bg-emerald-50",
        borderColor: "border-emerald-300",
        textColor: "text-emerald-600",
        icon: CheckCircle2,
        label: "Completado",
      },
      mastered: {
        bgColor: "bg-purple-50",
        borderColor: "border-purple-300",
        textColor: "text-purple-600",
        icon: Star,
        label: "Dominado",
      },
    }
    return configs[status]
  }

  const handleSkillClick = useCallback(
    (skill: SkillNode) => {
      setSelectedSkillId(skill.id)
      onSelectSkill(skill)
    },
    [onSelectSkill]
  )

  // Calculate SVG viewBox based on node positions
  const viewBox = useMemo(() => {
    if (graph.nodes.length === 0) return "0 0 800 600"
    const padding = 100
    const minX = Math.min(...graph.nodes.map((n) => n.position.x)) - padding
    const maxX = Math.max(...graph.nodes.map((n) => n.position.x)) + padding
    const minY = Math.min(...graph.nodes.map((n) => n.position.y)) - padding
    const maxY = Math.max(...graph.nodes.map((n) => n.position.y)) + padding
    return `${minX} ${minY} ${maxX - minX + 150} ${maxY - minY + 100}`
  }, [graph.nodes])

  return (
    <div className="flex gap-6">
      {/* Graph Visualization */}
      <div className="flex-1 bg-white rounded-2xl border border-slate-200 overflow-hidden">
        <div className="p-4 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-semibold text-slate-900">Mapa de Habilidades</h3>
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-slate-300" />
              <span className="text-slate-500">Bloqueado</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-indigo-500" />
              <span className="text-slate-500">Disponible</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-amber-500" />
              <span className="text-slate-500">En progreso</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-emerald-500" />
              <span className="text-slate-500">Completado</span>
            </div>
          </div>
        </div>

        <svg
          viewBox={viewBox}
          className="w-full h-[500px]"
          style={{ minHeight: "500px" }}
        >
          {/* Render edges first (behind nodes) */}
          {graph.edges.map((edge) => {
            const sourceNode = graph.nodes.find((n) => n.id === edge.source)
            const targetNode = graph.nodes.find((n) => n.id === edge.target)
            if (!sourceNode || !targetNode) return null

            const isHighlighted =
              hoveredSkillId === edge.source || hoveredSkillId === edge.target

            return (
              <line
                key={`${edge.source}-${edge.target}`}
                x1={sourceNode.position.x + 75}
                y1={sourceNode.position.y + 40}
                x2={targetNode.position.x + 75}
                y2={targetNode.position.y + 40}
                stroke={isHighlighted ? "#6366f1" : "#e2e8f0"}
                strokeWidth={isHighlighted ? 3 : 2}
                strokeDasharray={edge.type === "recommended" ? "5,5" : "none"}
                markerEnd="url(#arrowhead)"
                className="transition-all duration-200"
              />
            )
          })}

          {/* Arrow marker definition */}
          <defs>
            <marker
              id="arrowhead"
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon points="0 0, 10 3.5, 0 7" fill="#cbd5e1" />
            </marker>
          </defs>

          {/* Render nodes */}
          {graph.nodes.map((node) => {
            const config = getStatusConfig(node.status)
            const isSelected = selectedSkillId === node.id
            const isHovered = hoveredSkillId === node.id
            const StatusIcon = config.icon

            return (
              <g
                key={node.id}
                transform={`translate(${node.position.x}, ${node.position.y})`}
                onClick={() => handleSkillClick(node)}
                onMouseEnter={() => setHoveredSkillId(node.id)}
                onMouseLeave={() => setHoveredSkillId(null)}
                className="cursor-pointer"
              >
                <motion.rect
                  width="150"
                  height="80"
                  rx="12"
                  fill="white"
                  stroke={isSelected ? "#6366f1" : isHovered ? "#818cf8" : "#e2e8f0"}
                  strokeWidth={isSelected || isHovered ? 3 : 2}
                  initial={false}
                  animate={{
                    scale: isSelected ? 1.05 : isHovered ? 1.02 : 1,
                  }}
                  transition={{ duration: 0.2 }}
                  style={{ transformOrigin: "75px 40px" }}
                />

                {/* Status indicator */}
                <circle
                  cx="20"
                  cy="20"
                  r="12"
                  fill={config.bgColor.replace("bg-", "")}
                  className={config.bgColor}
                />
                <foreignObject x="8" y="8" width="24" height="24">
                  <StatusIcon className={`w-6 h-6 ${config.textColor}`} />
                </foreignObject>

                {/* Title */}
                <text
                  x="75"
                  y="30"
                  textAnchor="middle"
                  className="text-sm font-medium fill-slate-900"
                  style={{ fontSize: "12px" }}
                >
                  {node.title.length > 18
                    ? node.title.substring(0, 18) + "..."
                    : node.title}
                </text>

                {/* Progress bar for in_progress */}
                {node.status === "in_progress" && (
                  <>
                    <rect
                      x="15"
                      y="50"
                      width="120"
                      height="6"
                      rx="3"
                      fill="#e2e8f0"
                    />
                    <rect
                      x="15"
                      y="50"
                      width={120 * (node.progress / 100)}
                      height="6"
                      rx="3"
                      fill="#f59e0b"
                    />
                  </>
                )}

                {/* Hours estimate */}
                <text
                  x="75"
                  y="70"
                  textAnchor="middle"
                  className="fill-slate-400"
                  style={{ fontSize: "10px" }}
                >
                  {node.estimatedHours}h estimadas
                </text>
              </g>
            )
          })}
        </svg>
      </div>

      {/* Skill Detail Panel */}
      <div className="w-80 flex-shrink-0">
        {selectedSkill ? (
          <Card className="sticky top-8">
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <Badge
                  variant={
                    selectedSkill.status === "completed"
                      ? "success"
                      : selectedSkill.status === "in_progress"
                      ? "warning"
                      : selectedSkill.status === "available"
                      ? "default"
                      : "secondary"
                  }
                >
                  {getStatusConfig(selectedSkill.status).label}
                </Badge>
                <span className="text-sm text-slate-500">
                  Nivel {selectedSkill.difficulty}
                </span>
              </div>
              <CardTitle className="text-lg mt-2">{selectedSkill.title}</CardTitle>
              <CardDescription>{selectedSkill.description}</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Progress */}
              {selectedSkill.status === "in_progress" && (
                <div>
                  <div className="flex items-center justify-between text-sm mb-2">
                    <span className="text-slate-500">Progreso</span>
                    <span className="font-medium">{selectedSkill.progress}%</span>
                  </div>
                  <Progress value={selectedSkill.progress} variant="gradient" />
                </div>
              )}

              {/* Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
                    <Clock className="w-3 h-3" />
                    Duración
                  </div>
                  <p className="font-semibold text-slate-900">
                    {selectedSkill.estimatedHours}h
                  </p>
                </div>
                <div className="p-3 bg-slate-50 rounded-lg">
                  <div className="flex items-center gap-2 text-slate-500 text-xs mb-1">
                    <Target className="w-3 h-3" />
                    Dificultad
                  </div>
                  <p className="font-semibold text-slate-900">
                    {"★".repeat(selectedSkill.difficulty)}
                    {"☆".repeat(5 - selectedSkill.difficulty)}
                  </p>
                </div>
              </div>

              {/* Prerequisites */}
              {selectedSkill.prerequisites.length > 0 && (
                <div>
                  <h4 className="text-sm font-medium text-slate-700 mb-2">
                    Prerrequisitos
                  </h4>
                  <div className="space-y-1">
                    {selectedSkill.prerequisites.map((prereqId) => {
                      const prereq = graph.nodes.find((n) => n.id === prereqId)
                      if (!prereq) return null
                      const prereqConfig = getStatusConfig(prereq.status)
                      return (
                        <div
                          key={prereqId}
                          className="flex items-center gap-2 text-sm p-2 bg-slate-50 rounded"
                        >
                          <prereqConfig.icon
                            className={`w-4 h-4 ${prereqConfig.textColor}`}
                          />
                          <span className="text-slate-600">{prereq.title}</span>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {/* CTA */}
              {selectedSkill.status === "available" && (
                <Button
                  className="w-full"
                  onClick={() => onStartSkill(selectedSkill.id)}
                >
                  Comenzar Skill
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              )}
              {selectedSkill.status === "in_progress" && (
                <Button
                  className="w-full"
                  onClick={() => onStartSkill(selectedSkill.id)}
                >
                  Continuar
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              )}
              {selectedSkill.status === "locked" && (
                <Button className="w-full" disabled variant="secondary">
                  <Lock className="w-4 h-4 mr-2" />
                  Completa los prerrequisitos
                </Button>
              )}
              {(selectedSkill.status === "completed" ||
                selectedSkill.status === "mastered") && (
                <Button
                  className="w-full"
                  variant="outline"
                  onClick={() => onStartSkill(selectedSkill.id)}
                >
                  Repasar Skill
                </Button>
              )}
            </CardContent>
          </Card>
        ) : (
          <Card className="h-64 flex items-center justify-center">
            <div className="text-center text-slate-500">
              <Target className="w-12 h-12 mx-auto mb-3 text-slate-300" />
              <p>Selecciona una habilidad</p>
              <p className="text-sm">para ver los detalles</p>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}
