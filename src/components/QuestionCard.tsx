import { Question } from "@/data/questions"

interface QuestionCardProps {
  question: Question
  onAnswer: (correct: boolean) => void
}

export default function QuestionCard({ question, onAnswer }: QuestionCardProps) {
  return (
    <div className="p-6 bg-white rounded shadow-md w-full max-w-lg">
      <h2 className="text-xl font-bold mb-4">{question.question}</h2>
      <div className="grid gap-2">
        {question.options.map((opt) => (
          <button
            key={opt}
            className="w-full p-3 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 font-medium transition"
            onClick={() => onAnswer(opt === question.answer)}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}