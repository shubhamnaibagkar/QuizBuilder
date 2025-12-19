import { QuizResults } from "@/components/quiz-results"

// Mock data - will be replaced with database query
const mockQuizResult = {
  quizId: "1",
  quizTitle: "JavaScript Fundamentals",
  score: 3,
  totalPoints: 5,
  timeSpent: 8,
  completedAt: new Date().toISOString(),
  questions: [
    {
      id: "q1",
      question: "What is the correct way to declare a variable in JavaScript?",
      type: "multiple-choice" as const,
      userAnswer: "var x = 5",
      correctAnswer: "var x = 5",
      isCorrect: true,
      points: 1,
    },
    {
      id: "q2",
      question: "JavaScript is the same as Java.",
      type: "true-false" as const,
      userAnswer: "false",
      correctAnswer: "false",
      isCorrect: true,
      points: 1,
    },
    {
      id: "q3",
      question: "Which of the following are JavaScript data types?",
      type: "multi-select" as const,
      userAnswer: ["String", "Number"],
      correctAnswer: ["String", "Number", "Boolean"],
      isCorrect: false,
      points: 2,
    },
    {
      id: "q4",
      question: "What does 'DOM' stand for?",
      type: "short-answer" as const,
      userAnswer: "Document Object Model",
      correctAnswer: "Document Object Model",
      isCorrect: true,
      points: 1,
    },
  ],
}

export default function ResultsPage({
  params,
  searchParams,
}: {
  params: { id: string }
  searchParams: { score?: string; total?: string }
}) {
  // Use searchParams for immediate feedback or fetch from database
  const score = searchParams.score ? Number.parseInt(searchParams.score) : mockQuizResult.score
  const total = searchParams.total ? Number.parseInt(searchParams.total) : mockQuizResult.totalPoints

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <QuizResults result={{ ...mockQuizResult, score, totalPoints: total }} />
      </div>
    </div>
  )
}
