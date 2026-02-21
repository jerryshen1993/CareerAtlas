"use client"

import { useSearchParams, useRouter } from "next/navigation"

export default function CareerSelection() {
  const router = useRouter()
  const params = useSearchParams()
  const grade = params.get("grade") || "7"

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-3xl font-bold mb-6">Choose Your Career</h1>
      <button
        className="p-4 bg-green-500 text-white rounded hover:bg-green-600"
        onClick={() => router.push(`/simulation?grade=${grade}&career=doctor`)}
      >
        Doctor
      </button>
      <p className="mt-4 text-gray-600">Other careers coming soon!</p>
    </main>
  )
}