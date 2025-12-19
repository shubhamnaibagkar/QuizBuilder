"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { QuestionBuilder } from "@/components/question-builder"
import { Plus, Save } from "lucide-react"

type Question = {
  id: string
  type: "multiple-choice" | "true-false" | "short-answer" | "multi-select"
  question: string
  options?: string[]
  correctAnswer?: string | string[]
  points: number
}

export function QuizBuilderForm() {
  const [quizTitle, setQuizTitle] = useState("")
  const [quizDescription, setQuizDescription] = useState("")
  const [questions, setQuestions] = useState<Question[]>([])
  const [questionType, setQuestionType] = useState<Question["type"]>("multiple-choice")

  const addQuestion = () => {
    const newQuestion: Question = {
      id: Math.random().toString(36).substr(2, 9),
      type: questionType,
      question: "",
      options: questionType === "multiple-choice" || questionType === "multi-select" ? ["", "", "", ""] : undefined,
      correctAnswer: questionType === "true-false" ? "true" : undefined,
      points: 1,
    }
    setQuestions([...questions, newQuestion])
  }

  const updateQuestion = (id: string, updates: Partial<Question>) => {
    setQuestions(questions.map((q) => (q.id === id ? { ...q, ...updates } : q)))
  }

  const deleteQuestion = (id: string) => {
    setQuestions(questions.filter((q) => q.id !== id))
  }

  const handleSave = () => {
    const quiz = {
      title: quizTitle,
      description: quizDescription,
      questions,
    }
    console.log("[v0] Quiz saved:", quiz)
    // TODO: Save to database when backend is ready
  }

  return (
    <div className="space-y-6">
      {/* Quiz Details */}
      <Card>
        <CardHeader>
          <CardTitle>Quiz Details</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="title">Quiz Title</Label>
            <Input
              id="title"
              placeholder="Enter quiz title"
              value={quizTitle}
              onChange={(e) => setQuizTitle(e.target.value)}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              placeholder="Enter quiz description"
              value={quizDescription}
              onChange={(e) => setQuizDescription(e.target.value)}
              rows={3}
            />
          </div>
        </CardContent>
      </Card>

      {/* Questions */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-semibold text-foreground">Questions</h2>
          <div className="flex items-center gap-2">
            <Select value={questionType} onValueChange={(value: Question["type"]) => setQuestionType(value)}>
              <SelectTrigger className="w-[180px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="multiple-choice">Multiple Choice</SelectItem>
                <SelectItem value="true-false">True/False</SelectItem>
                <SelectItem value="short-answer">Short Answer</SelectItem>
                <SelectItem value="multi-select">Multi-Select</SelectItem>
              </SelectContent>
            </Select>
            <Button onClick={addQuestion}>
              <Plus className="h-4 w-4 mr-2" />
              Add Question
            </Button>
          </div>
        </div>

        {questions.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <p className="text-muted-foreground">No questions yet. Click "Add Question" to get started.</p>
            </CardContent>
          </Card>
        ) : (
          questions.map((question, index) => (
            <QuestionBuilder
              key={question.id}
              question={question}
              index={index}
              onUpdate={(updates) => updateQuestion(question.id, updates)}
              onDelete={() => deleteQuestion(question.id)}
            />
          ))
        )}
      </div>

      {/* Save Button */}
      <div className="flex justify-end gap-4 pt-4">
        <Button variant="outline" size="lg">
          Cancel
        </Button>
        <Button onClick={handleSave} size="lg" disabled={!quizTitle || questions.length === 0}>
          <Save className="h-4 w-4 mr-2" />
          Save Quiz
        </Button>
      </div>
    </div>
  )
}
