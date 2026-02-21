export default function Roadmap() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen p-4 bg-gray-100">
      <h1 className="text-3xl font-bold mb-4">High School Roadmap to Become a Doctor</h1>
      <ul className="list-disc ml-6 mb-4">
        <li>ENG4U – English</li>
        <li>SBI4U – Biology</li>
        <li>SCH4U – Chemistry</li>
        <li>MHF4U – Advanced Functions</li>
        <li>MCV4U – Calculus</li>
      </ul>
      <p>Recommended Universities:</p>
      <ul className="list-disc ml-6">
        <li>University of Toronto – Life Sciences</li>
        <li>McMaster University – Health Sciences</li>
        <li>University of British Columbia – Science</li>
      </ul>
    </main>
  )
}