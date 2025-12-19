import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, FileQuestion } from "lucide-react"

// Mock data - will be replaced with database queries
const mockQuizzes = [
  {
    id: "1",
    title: "JavaScript Fundamentals",
    description: "Test your knowledge of JavaScript basics",
    questionCount: 10,
    estimatedTime: 15,
    category: "Programming",
  },
  {
    id: "2",
    title: "World Geography",
    description: "How well do you know world capitals and countries?",
    questionCount: 20,
    estimatedTime: 20,
    category: "Geography",
  },
  {
    id: "3",
    title: "Marketing 101",
    description: "Essential marketing concepts and strategies",
    questionCount: 15,
    estimatedTime: 12,
    category: "Business",
  },
]

export default function QuizzesPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Available Quizzes</h1>
            <p className="text-muted-foreground">Choose a quiz to test your knowledge</p>
          </div>

          <div className="grid gap-6">
            {mockQuizzes.map((quiz) => (
              <Card key={quiz.id}>
                <CardHeader>
                  <div className="flex items-start justify-between">
                    <div>
                      <CardTitle className="text-2xl mb-2">{quiz.title}</CardTitle>
                      <CardDescription className="text-base">{quiz.description}</CardDescription>
                    </div>
                    <span className="text-xs font-medium px-3 py-1 rounded-full bg-secondary text-secondary-foreground">
                      {quiz.category}
                    </span>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <FileQuestion className="h-4 w-4" />
                        <span>{quiz.questionCount} questions</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Clock className="h-4 w-4" />
                        <span>{quiz.estimatedTime} min</span>
                      </div>
                    </div>
                    <Link href={`/quiz/${quiz.id}`}>
                      <Button>Start Quiz</Button>
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
