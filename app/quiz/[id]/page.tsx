import { QuizInterface } from "@/components/quiz-interface"

// Mock quiz data - will be replaced with database query
const mockQuiz = {
  id: "1",
  title: "JavaScript Fundamentals",
  description: "Test your knowledge of JavaScript basics",
  questions: [
    {
      id: "q1",
      type: "multiple-choice" as const,
      question: "What is the correct way to declare a variable in JavaScript?",
      options: ["var x = 5", "variable x = 5", "v x = 5", "dim x = 5"],
      correctAnswer: "var x = 5",
      points: 1,
    },
    {
      id: "q2",
      type: "true-false" as const,
      question: "JavaScript is the same as Java.",
      correctAnswer: "false",
      points: 1,
    },
    {
      id: "q3",
      type: "multi-select" as const,
      question: "Which of the following are JavaScript data types?",
      options: ["String", "Number", "Character", "Boolean"],
      correctAnswer: ["String", "Number", "Boolean"],
      points: 2,
    },
    {
      id: "q4",
      type: "short-answer" as const,
      question: "What does 'DOM' stand for?",
      correctAnswer: "Document Object Model",
      points: 1,
    },
  ],
}

export default function QuizPage({ params }: { params: { id: string } }) {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <QuizInterface quiz={mockQuiz} />
      </div>
    </div>
  )
}
