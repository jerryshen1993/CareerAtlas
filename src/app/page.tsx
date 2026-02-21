"use client"

import { useRouter } from "next/navigation"

export default function Home() {
  const router = useRouter()

  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-4xl font-bold mb-6">Reverse Career Simulator</h1>
      <p className="mb-4">Select your grade to start:</p>
      <div className="flex gap-4">
        {[7, 8, 9].map((grade) => (
          <button
            key={grade}
            className="p-4 bg-blue-500 text-white rounded hover:bg-blue-600"
            onClick={() => router.push(`/career?grade=${grade}`)}
          >
            Grade {grade}
          </button>
        ))}
      </div>
    </main>
  )
}