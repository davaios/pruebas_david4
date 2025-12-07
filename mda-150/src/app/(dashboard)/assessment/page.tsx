"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { CognitiveAssessment } from "@/components/assessment/cognitive-assessment"
import { AssessmentResults } from "@/components/assessment/assessment-results"
import { useAuthStore } from "@/stores/auth-store"
import { createClient } from "@/lib/supabase/client"
import type { CognitiveProfile } from "@/types"

export default function AssessmentPage() {
  const router = useRouter()
  const { user, setUser } = useAuthStore()
  const [profile, setProfile] = useState<CognitiveProfile | null>(null)
  const [isCompleted, setIsCompleted] = useState(false)
  const supabase = createClient()

  const handleComplete = async (cognitiveProfile: CognitiveProfile) => {
    setProfile(cognitiveProfile)
    setIsCompleted(true)

    // Save to database
    if (user) {
      try {
        // Update user profile with cognitive style
        await supabase
          .from("profiles")
          .update({
            cognitive_style: cognitiveProfile.style,
            cognitive_profile: cognitiveProfile as unknown as Record<string, unknown>,
            onboarding_completed: true,
          })
          .eq("id", user.id)

        // Save assessment record
        await supabase.from("assessments").insert({
          user_id: user.id,
          type: "cognitive_initial",
          results: cognitiveProfile as unknown as Record<string, unknown>,
          cognitive_style: cognitiveProfile.style,
          strengths: cognitiveProfile.strengths,
          areas_to_improve: cognitiveProfile.weaknesses,
          recommendations: {
            sessionLength: cognitiveProfile.preferredSessionLength,
            optimalDifficulty: cognitiveProfile.optimalDifficulty,
          },
        })

        // Update local state
        setUser({
          ...user,
          cognitive_style: cognitiveProfile.style,
          cognitive_profile: cognitiveProfile as unknown as Record<string, unknown>,
        })
      } catch (error) {
        console.error("Error saving assessment:", error)
      }
    }
  }

  const handleContinue = () => {
    router.push("/skills")
  }

  return (
    <div className="max-w-4xl mx-auto py-8">
      {!isCompleted ? (
        <CognitiveAssessment onComplete={handleComplete} />
      ) : profile ? (
        <AssessmentResults profile={profile} onContinue={handleContinue} />
      ) : null}
    </div>
  )
}
