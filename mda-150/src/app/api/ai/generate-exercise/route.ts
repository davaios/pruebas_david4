import { NextRequest, NextResponse } from "next/server"
import { createClient } from "@/lib/supabase/server"
import { AIService } from "@/services/ai-service"

export async function POST(request: NextRequest) {
  try {
    const supabase = await createClient()

    // Verify authentication
    const {
      data: { user },
    } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 })
    }

    // Get user profile
    const { data: profile } = await supabase
      .from("profiles")
      .select("cognitive_profile")
      .eq("id", user.id)
      .single()

    const body = await request.json()
    const { skillTitle, skillDescription, difficulty, exerciseType } = body

    if (!skillTitle || !exerciseType) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      )
    }

    // Generate exercise with AI
    const exercise = await AIService.generateExercise(
      skillTitle,
      skillDescription || "",
      profile?.cognitive_profile || {
        style: "mixed",
        strengths: [],
        weaknesses: [],
        learningSpeed: "average",
        preferredSessionLength: 30,
        optimalDifficulty: 0.5,
        retentionRate: 0.5,
      },
      difficulty || 2,
      exerciseType
    )

    return NextResponse.json({ exercise })
  } catch (error) {
    console.error("Error generating exercise:", error)
    return NextResponse.json(
      { error: "Failed to generate exercise" },
      { status: 500 }
    )
  }
}
