"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Progress } from "@/components/ui/progress"
import { ChevronLeft, ChevronRight } from "lucide-react"

type Question = {
  id: string
  type: "multiple-choice" | "true-false" | "short-answer" | "multi-select"
  question: string
  options?: string[]
  correctAnswer?: string | string[]
  points: number
}

type Quiz = {
  id: string
  title: string
  description: string
  questions: Question[]
}

type QuizInterfaceProps = {
  quiz: Quiz
}

export function QuizInterface({ quiz }: QuizInterfaceProps) {
  const router = useRouter()
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string | string[]>>({})
  const [isSubmitted, setIsSubmitted] = useState(false)

  const currentQuestion = quiz.questions[currentQuestionIndex]
  const progress = ((currentQuestionIndex + 1) / quiz.questions.length) * 100

  const handleAnswer = (questionId: string, answer: string | string[]) => {
    setAnswers({ ...answers, [questionId]: answer })
  }

  const handleNext = () => {
    if (currentQuestionIndex < quiz.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
    }
  }

  const handlePrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(currentQuestionIndex - 1)
    }
  }

  const handleSubmit = () => {
    setIsSubmitted(true)
    // Calculate score
    let score = 0
    let totalPoints = 0

    quiz.questions.forEach((q) => {
      totalPoints += q.points
      const userAnswer = answers[q.id]

      if (q.type === "multi-select") {
        const correct = q.correctAnswer as string[]
        const user = userAnswer as string[]
        if (user && correct.length === user.length && correct.every((ans) => user.includes(ans))) {
          score += q.points
        }
      } else if (q.type === "short-answer") {
        // For short answer, we'll just check if something was entered
        // In a real app, this would need manual grading or fuzzy matching
        if (userAnswer && (userAnswer as string).trim().length > 0) {
          score += q.points
        }
      } else {
        if (userAnswer === q.correctAnswer) {
          score += q.points
        }
      }
    })

    console.log("[v0] Quiz submitted:", { score, totalPoints, answers })
    // Redirect to results page
    router.push(`/results/${quiz.id}?score=${score}&total=${totalPoints}`)
  }

  const toggleMultiSelect = (option: string) => {
    const currentAnswers = (answers[currentQuestion.id] as string[]) || []
    const newAnswers = currentAnswers.includes(option)
      ? currentAnswers.filter((a) => a !== option)
      : [...currentAnswers, option]
    handleAnswer(currentQuestion.id, newAnswers)
  }

  return (
    <div className="max-w-3xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-foreground mb-2">{quiz.title}</h1>
        <p className="text-muted-foreground">{quiz.description}</p>
      </div>

      {/* Progress */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-muted-foreground">
            Question {currentQuestionIndex + 1} of {quiz.questions.length}
          </span>
          <span className="text-sm text-muted-foreground">{Math.round(progress)}% Complete</span>
        </div>
        <Progress value={progress} />
      </div>

      {/* Question Card */}
      <Card className="mb-6">
        <CardHeader>
          <CardTitle className="text-xl text-balance">{currentQuestion.question}</CardTitle>
          <p className="text-sm text-muted-foreground">{currentQuestion.points} point(s)</p>
        </CardHeader>
        <CardContent>
          {/* Multiple Choice */}
          {currentQuestion.type === "multiple-choice" && (
            <RadioGroup
              value={answers[currentQuestion.id] as string}
              onValueChange={(value) => handleAnswer(currentQuestion.id, value)}
            >
              <div className="space-y-3">
                {currentQuestion.options?.map((option, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <RadioGroupItem value={option} id={`option-${index}`} />
                    <Label htmlFor={`option-${index}`} className="cursor-pointer flex-1">
                      {option}
                    </Label>
                  </div>
                ))}
              </div>
            </RadioGroup>
          )}

          {/* True/False */}
          {currentQuestion.type === "true-false" && (
            <RadioGroup
              value={answers[currentQuestion.id] as string}
              onValueChange={(value) => handleAnswer(currentQuestion.id, value)}
            >
              <div className="space-y-3">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="true" id="true" />
                  <Label htmlFor="true" className="cursor-pointer flex-1">
                    True
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="false" id="false" />
                  <Label htmlFor="false" className="cursor-pointer flex-1">
                    False
                  </Label>
                </div>
              </div>
            </RadioGroup>
          )}

          {/* Multi-Select */}
          {currentQuestion.type === "multi-select" && (
            <div className="space-y-3">
              {currentQuestion.options?.map((option, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <Checkbox
                    checked={((answers[currentQuestion.id] as string[]) || []).includes(option)}
                    onCheckedChange={() => toggleMultiSelect(option)}
                    id={`multi-${index}`}
                  />
                  <Label htmlFor={`multi-${index}`} className="cursor-pointer flex-1">
                    {option}
                  </Label>
                </div>
              ))}
            </div>
          )}

          {/* Short Answer */}
          {currentQuestion.type === "short-answer" && (
            <Input
              placeholder="Type your answer here..."
              value={(answers[currentQuestion.id] as string) || ""}
              onChange={(e) => handleAnswer(currentQuestion.id, e.target.value)}
            />
          )}
        </CardContent>
      </Card>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <Button variant="outline" onClick={handlePrevious} disabled={currentQuestionIndex === 0}>
          <ChevronLeft className="h-4 w-4 mr-2" />
          Previous
        </Button>

        {currentQuestionIndex === quiz.questions.length - 1 ? (
          <Button onClick={handleSubmit} size="lg">
            Submit Quiz
          </Button>
        ) : (
          <Button onClick={handleNext}>
            Next
            <ChevronRight className="h-4 w-4 ml-2" />
          </Button>
        )}
      </div>
    </div>
  )
}
