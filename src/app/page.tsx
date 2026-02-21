"use client"

import { useRouter } from "next/navigation"

export default function Home() {
  const router = useRouter()

  return (
   <main className="flex flex-col items-center justify-center min-h-screen bg-gray-50 p-6">
      <h1 className="text-5xl font-extrabold mb-8 text-gray-900">Career Atlas</h1>
      <p className="mb-6 text-gray-700 text-lg">Select your grade to start:</p>
      <div className="flex gap-4">
        {[7, 8, 9].map((grade) => (
          <button
            key={grade}
            className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow hover:bg-blue-700 transition"
            onClick={() => router.push(`/career?grade=${grade}`)}
          >
            Grade {grade}
          </button>
        ))}
      </div>
    </main>
  )
}