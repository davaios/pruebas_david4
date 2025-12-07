import Anthropic from "@anthropic-ai/sdk"
import type { Exercise, AIFeedback, CognitiveProfile, GeneratedExercise } from "@/types"

const anthropic = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
})

export class AIService {
  /**
   * Generate personalized exercises based on skill and user profile
   */
  static async generateExercise(
    skillTitle: string,
    skillDescription: string,
    userProfile: CognitiveProfile,
    difficulty: number,
    exerciseType: Exercise["type"]
  ): Promise<GeneratedExercise> {
    const prompt = `Genera un ejercicio de práctica para la habilidad "${skillTitle}".

Descripción de la habilidad: ${skillDescription}

Perfil del estudiante:
- Estilo de aprendizaje: ${userProfile.style}
- Fortalezas: ${userProfile.strengths.join(", ")}
- Áreas de mejora: ${userProfile.weaknesses.join(", ")}
- Nivel de dificultad objetivo: ${difficulty}/5

Tipo de ejercicio: ${exerciseType}

Genera el ejercicio en formato JSON con la siguiente estructura:
{
  "type": "${exerciseType}",
  "title": "Título del ejercicio",
  "description": "Descripción breve",
  "content": {
    ${
      exerciseType === "multiple_choice"
        ? `"question": "Pregunta",
    "options": [{"id": "a", "text": "Opción A"}, ...],
    "correctAnswer": "id de la respuesta correcta",
    "explanation": "Explicación de por qué es correcta"`
        : exerciseType === "coding"
        ? `"instructions": "Instrucciones detalladas",
    "starterCode": "Código inicial",
    "solution": "Solución completa",
    "hints": ["Pista 1", "Pista 2"],
    "testCases": [{"input": "...", "expected": "..."}]`
        : `"scenario": "Descripción del escenario",
    "tasks": ["Tarea 1", "Tarea 2", ...],
    "rubric": [{"criterion": "...", "points": 10, "description": "..."}]`
    }
  },
  "difficulty": ${difficulty},
  "context": "Contexto o tema específico del ejercicio"
}

El ejercicio debe ser:
1. Relevante para la habilidad
2. Adaptado al estilo de aprendizaje ${userProfile.style}
3. Del nivel de dificultad ${difficulty}/5
4. Práctico y aplicable a escenarios reales
5. En español`

    try {
      const response = await anthropic.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 2000,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      })

      const content = response.content[0]
      if (content.type === "text") {
        // Extract JSON from response
        const jsonMatch = content.text.match(/\{[\s\S]*\}/)
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0]) as GeneratedExercise
        }
      }

      throw new Error("Failed to parse AI response")
    } catch (error) {
      console.error("Error generating exercise:", error)
      throw error
    }
  }

  /**
   * Evaluate user answer and provide feedback
   */
  static async evaluateAnswer(
    exercise: Exercise,
    userAnswer: unknown,
    userProfile: CognitiveProfile
  ): Promise<AIFeedback> {
    const prompt = `Evalúa la respuesta del estudiante para el siguiente ejercicio:

Ejercicio: ${exercise.title}
Tipo: ${exercise.type}
Descripción: ${exercise.description}
Contenido del ejercicio: ${JSON.stringify(exercise.content)}

Respuesta del estudiante: ${JSON.stringify(userAnswer)}

Perfil del estudiante:
- Estilo de aprendizaje: ${userProfile.style}
- Nivel de dificultad del ejercicio: ${exercise.difficulty}/5

Proporciona feedback detallado en formato JSON:
{
  "overall": "Evaluación general de la respuesta (2-3 oraciones)",
  "isCorrect": true/false,
  "strengths": ["Aspecto positivo 1", "Aspecto positivo 2"],
  "improvements": ["Área de mejora 1", "Área de mejora 2"],
  "suggestions": ["Sugerencia específica 1", "Sugerencia específica 2"],
  "nextSteps": ["Siguiente paso recomendado 1", "Siguiente paso recomendado 2"],
  "confidence": 0.0-1.0 (tu confianza en la evaluación)
}

El feedback debe ser:
1. Constructivo y motivador
2. Específico para la respuesta dada
3. Adaptado al estilo de aprendizaje ${userProfile.style}
4. En español
5. Enfocado en el aprendizaje, no solo en si está correcto o no`

    try {
      const response = await anthropic.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1500,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      })

      const content = response.content[0]
      if (content.type === "text") {
        const jsonMatch = content.text.match(/\{[\s\S]*\}/)
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0]) as AIFeedback
        }
      }

      // Return default feedback if parsing fails
      return {
        overall: "No se pudo evaluar la respuesta automáticamente.",
        strengths: [],
        improvements: [],
        suggestions: ["Revisa tu respuesta e intenta de nuevo"],
        nextSteps: ["Continúa practicando con ejercicios similares"],
        confidence: 0.5,
      }
    } catch (error) {
      console.error("Error evaluating answer:", error)
      throw error
    }
  }

  /**
   * Generate personalized learning recommendations
   */
  static async generateRecommendations(
    userProgress: {
      completedSkills: string[]
      weakAreas: string[]
      strongAreas: string[]
      recentScores: number[]
    },
    availableSkills: { id: string; title: string; description: string }[]
  ): Promise<{
    nextSkills: string[]
    focusAreas: string[]
    studyTips: string[]
  }> {
    const prompt = `Basándote en el progreso del estudiante, genera recomendaciones personalizadas:

Progreso del estudiante:
- Habilidades completadas: ${userProgress.completedSkills.join(", ")}
- Áreas débiles: ${userProgress.weakAreas.join(", ")}
- Áreas fuertes: ${userProgress.strongAreas.join(", ")}
- Puntuaciones recientes: ${userProgress.recentScores.join(", ")}

Habilidades disponibles:
${availableSkills.map((s) => `- ${s.id}: ${s.title} - ${s.description}`).join("\n")}

Proporciona recomendaciones en formato JSON:
{
  "nextSkills": ["ID de habilidad recomendada 1", "ID de habilidad recomendada 2"],
  "focusAreas": ["Área de enfoque 1", "Área de enfoque 2"],
  "studyTips": ["Consejo de estudio 1", "Consejo de estudio 2", "Consejo de estudio 3"]
}

Las recomendaciones deben:
1. Considerar las dependencias entre habilidades
2. Reforzar áreas débiles sin abandonar las fuertes
3. Mantener la motivación con desafíos alcanzables
4. Ser específicas y accionables`

    try {
      const response = await anthropic.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        messages: [
          {
            role: "user",
            content: prompt,
          },
        ],
      })

      const content = response.content[0]
      if (content.type === "text") {
        const jsonMatch = content.text.match(/\{[\s\S]*\}/)
        if (jsonMatch) {
          return JSON.parse(jsonMatch[0])
        }
      }

      return {
        nextSkills: [],
        focusAreas: [],
        studyTips: ["Continúa practicando regularmente"],
      }
    } catch (error) {
      console.error("Error generating recommendations:", error)
      throw error
    }
  }

  /**
   * Detect user frustration and provide support
   */
  static async detectFrustrationAndSupport(
    recentAttempts: {
      exerciseId: string
      isCorrect: boolean
      timeSpent: number
      hintsUsed: number
    }[]
  ): Promise<{
    frustrationLevel: "low" | "medium" | "high"
    suggestedAction: string
    encouragement: string
  }> {
    // Simple heuristic-based frustration detection
    const recentFails = recentAttempts.filter((a) => !a.isCorrect).length
    const avgTime = recentAttempts.reduce((sum, a) => sum + a.timeSpent, 0) / recentAttempts.length
    const hintsUsed = recentAttempts.reduce((sum, a) => sum + a.hintsUsed, 0)

    let frustrationLevel: "low" | "medium" | "high" = "low"
    let suggestedAction = "Continúa con el siguiente ejercicio"
    let encouragement = "¡Vas muy bien! Sigue así."

    if (recentFails >= 3 || hintsUsed >= 5) {
      frustrationLevel = "high"
      suggestedAction = "Toma un descanso de 5 minutos y revisa el material teórico"
      encouragement =
        "Aprender es un proceso. Cada error es una oportunidad para mejorar. Tómate un momento y vuelve con energías renovadas."
    } else if (recentFails >= 2 || avgTime > 300) {
      frustrationLevel = "medium"
      suggestedAction = "Prueba un ejercicio más sencillo para recuperar confianza"
      encouragement =
        "Estás progresando. A veces es útil dar un paso atrás para dar dos hacia adelante."
    }

    return {
      frustrationLevel,
      suggestedAction,
      encouragement,
    }
  }
}
