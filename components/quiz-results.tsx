"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, XCircle, Clock, Award } from "lucide-react"
import { Progress } from "@/components/ui/progress"

type QuestionResult = {
  id: string
  question: string
  type: "multiple-choice" | "true-false" | "short-answer" | "multi-select"
  userAnswer: string | string[]
  correctAnswer: string | string[]
  isCorrect: boolean
  points: number
}

type QuizResult = {
  quizId: string
  quizTitle: string
  score: number
  totalPoints: number
  timeSpent: number
  completedAt: string
  questions: QuestionResult[]
}

type QuizResultsProps = {
  result: QuizResult
}

export function QuizResults({ result }: QuizResultsProps) {
  const percentage = Math.round((result.score / result.totalPoints) * 100)
  const correctAnswers = result.questions.filter((q) => q.isCorrect).length

  const getGrade = (percent: number) => {
    if (percent >= 90) return { grade: "A", color: "text-green-600", message: "Excellent!" }
    if (percent >= 80) return { grade: "B", color: "text-blue-600", message: "Great job!" }
    if (percent >= 70) return { grade: "C", color: "text-yellow-600", message: "Good effort!" }
    if (percent >= 60) return { grade: "D", color: "text-orange-600", message: "Keep practicing!" }
    return { grade: "F", color: "text-red-600", message: "Need improvement" }
  }

  const gradeInfo = getGrade(percentage)

  const formatAnswer = (answer: string | string[]) => {
    if (Array.isArray(answer)) {
      return answer.join(", ")
    }
    return answer
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Header */}
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-foreground mb-2">Quiz Complete!</h1>
        <p className="text-muted-foreground">{result.quizTitle}</p>
      </div>

      {/* Score Overview */}
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="text-center text-2xl">Your Results</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col items-center space-y-6">
            {/* Grade */}
            <div className="text-center">
              <div className={`text-7xl font-bold ${gradeInfo.color}`}>{gradeInfo.grade}</div>
              <p className="text-lg text-muted-foreground mt-2">{gradeInfo.message}</p>
            </div>

            {/* Score */}
            <div className="w-full max-w-md">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-muted-foreground">Score</span>
                <span className="text-2xl font-bold text-foreground">
                  {result.score} / {result.totalPoints}
                </span>
              </div>
              <Progress value={percentage} className="h-3" />
              <p className="text-center text-sm text-muted-foreground mt-2">{percentage}%</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8 w-full max-w-md">
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <CheckCircle2 className="h-6 w-6 text-green-600" />
                </div>
                <p className="text-2xl font-bold text-foreground">{correctAnswers}</p>
                <p className="text-sm text-muted-foreground">Correct</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <XCircle className="h-6 w-6 text-red-600" />
                </div>
                <p className="text-2xl font-bold text-foreground">{result.questions.length - correctAnswers}</p>
                <p className="text-sm text-muted-foreground">Incorrect</p>
              </div>
              <div className="text-center">
                <div className="flex items-center justify-center mb-2">
                  <Clock className="h-6 w-6 text-blue-600" />
                </div>
                <p className="text-2xl font-bold text-foreground">{result.timeSpent}</p>
                <p className="text-sm text-muted-foreground">Minutes</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Question Review */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-4">Question Review</h2>
        <div className="space-y-4">
          {result.questions.map((question, index) => (
            <Card key={question.id}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="text-lg flex items-center gap-2">
                      Question {index + 1}
                      {question.isCorrect ? (
                        <CheckCircle2 className="h-5 w-5 text-green-600" />
                      ) : (
                        <XCircle className="h-5 w-5 text-red-600" />
                      )}
                    </CardTitle>
                    <CardDescription className="mt-2 text-base">{question.question}</CardDescription>
                  </div>
                  <span className="text-sm font-medium text-muted-foreground">{question.points} pt(s)</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Your Answer:</p>
                  <p className={`text-base ${question.isCorrect ? "text-green-600" : "text-red-600"}`}>
                    {formatAnswer(question.userAnswer)}
                  </p>
                </div>
                {!question.isCorrect && (
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-1">Correct Answer:</p>
                    <p className="text-base text-green-600">{formatAnswer(question.correctAnswer)}</p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center justify-center gap-4">
        <Link href="/quizzes">
          <Button variant="outline" size="lg">
            Take Another Quiz
          </Button>
        </Link>
        <Link href="/dashboard">
          <Button size="lg">
            <Award className="h-4 w-4 mr-2" />
            View Dashboard
          </Button>
        </Link>
      </div>
    </div>
  )
}
