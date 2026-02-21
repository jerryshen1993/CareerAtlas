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
            className="p-2 bg-blue-500 text-white rounded hover:bg-blue-600"
            onClick={() => onAnswer(opt === question.answer)}
          >
            {opt}
          </button>
        ))}
      </div>
    </div>
  )
}