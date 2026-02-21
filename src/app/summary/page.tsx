"use client"

import { useSearchParams, useRouter } from "next/navigation"

export default function Summary() {
  const router = useRouter()
  const params = useSearchParams()
  const patients = parseInt(params.get("patients") || "0")
  const energy = parseInt(params.get("energy") || "0")
  const stress = parseInt(params.get("stress") || "0")
  const fulfillment = parseInt(params.get("fulfillment") || "0")

  let readiness = "Needs Work"
  if (patients >= 15) readiness = "Strong Fit"
  else if (patients >= 10) readiness = "Moderate Fit"

  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-100">
      <h1 className="text-3xl font-bold mb-4">Simulation Summary</h1>
      <p>Patients Treated: {patients}</p>
      <p>Energy Remaining: {energy}</p>
      <p>Stress Level: {stress}</p>
      <p>Fulfillment: {fulfillment}</p>
      <p className="mt-4 font-bold text-xl">Career Readiness: {readiness}</p>

      <button
        className="mt-6 p-3 bg-blue-500 text-white rounded hover:bg-blue-600"
        onClick={() => router.push(`/roadmap`)}
      >
        See High School Roadmap
      </button>
    </main>
  )
}