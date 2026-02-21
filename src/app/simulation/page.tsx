"use client"

import { useSearchParams, useRouter } from "next/navigation"
import { useState } from "react"
import { questions } from "@/data/questions"
import QuestionCard from "@/components/QuestionCard"
import MetricBar from "@/components/MetricBar"

export default function Simulation() {
  const router = useRouter()
  const params = useSearchParams()
  const grade = parseInt(params.get("grade") || "7")

  const filteredQuestions = questions.filter((q) => q.grade === grade)

  const [currentIndex, setCurrentIndex] = useState(0)
  const [patients, setPatients] = useState(0)
  const [energy, setEnergy] = useState(100)
  const [stress, setStress] = useState(20)
  const [fulfillment, setFulfillment] = useState(50)

  const handleAnswer = (correct: boolean) => {
    if (correct) {
      setPatients(patients + 1)
      setFulfillment(fulfillment + 3)
    } else {
      setEnergy(energy - 5)
      setStress(stress + 3)
    }

    if (currentIndex + 1 < filteredQuestions.length && energy > 0) {
      setCurrentIndex(currentIndex + 1)
    } else {
      router.push(
        `/summary?patients=${patients}&energy=${energy}&stress=${stress}&fulfillment=${fulfillment}`
      )
    }
  }

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-100">
      <div className="w-full max-w-md">
        <MetricBar label="Patients" value={patients} max={20} />
        <MetricBar label="Energy" value={energy} max={100} />
        <MetricBar label="Stress" value={stress} max={100} />
        <MetricBar label="Fulfillment" value={fulfillment} max={100} />
      </div>

      <div className="mt-6 w-full max-w-md">
        <QuestionCard question={filteredQuestions[currentIndex]} onAnswer={handleAnswer} />
      </div>
    </main>
  )
}