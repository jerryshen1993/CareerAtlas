export interface Question {
  id: number
  grade: number
  question: string
  options: string[]
  answer: string
}

export const questions: Question[] = [
  {
    id: 1,
    grade: 7,
    question: "What is the function of red blood cells?",
    options: ["Carry oxygen", "Fight infection", "Digest food", "Produce hormones"],
    answer: "Carry oxygen"
  },
  {
    id: 2,
    grade: 7,
    question: "Which organ pumps blood throughout the body?",
    options: ["Lungs", "Heart", "Liver", "Kidneys"],
    answer: "Heart"
  },
  {
    id: 3,
    grade: 8,
    question: "Which type of blood cells help fight infection?",
    options: ["White blood cells", "Red blood cells", "Platelets", "Plasma"],
    answer: "White blood cells"
  },
  {
    id: 4,
    grade: 9,
    question: "What element is essential for hemoglobin in blood?",
    options: ["Iron", "Calcium", "Potassium", "Sodium"],
    answer: "Iron"
  }
]