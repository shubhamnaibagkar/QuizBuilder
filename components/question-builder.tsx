"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Checkbox } from "@/components/ui/checkbox"
import { Trash2 } from "lucide-react"

type Question = {
  id: string
  type: "multiple-choice" | "true-false" | "short-answer" | "multi-select"
  question: string
  options?: string[]
  correctAnswer?: string | string[]
  points: number
}

type QuestionBuilderProps = {
  question: Question
  index: number
  onUpdate: (updates: Partial<Question>) => void
  onDelete: () => void
}

export function QuestionBuilder({ question, index, onUpdate, onDelete }: QuestionBuilderProps) {
  const updateOption = (optionIndex: number, value: string) => {
    const newOptions = [...(question.options || [])]
    newOptions[optionIndex] = value
    onUpdate({ options: newOptions })
  }

  const toggleMultiSelectAnswer = (option: string) => {
    const currentAnswers = (question.correctAnswer as string[]) || []
    const newAnswers = currentAnswers.includes(option)
      ? currentAnswers.filter((a) => a !== option)
      : [...currentAnswers, option]
    onUpdate({ correctAnswer: newAnswers })
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">
            Question {index + 1}
            <span className="ml-2 text-sm font-normal text-muted-foreground">({question.type})</span>
          </CardTitle>
          <Button variant="ghost" size="icon" onClick={onDelete}>
            <Trash2 className="h-4 w-4 text-destructive" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Question Text */}
        <div className="space-y-2">
          <Label>Question</Label>
          <Input
            placeholder="Enter your question"
            value={question.question}
            onChange={(e) => onUpdate({ question: e.target.value })}
          />
        </div>

        {/* Multiple Choice */}
        {question.type === "multiple-choice" && (
          <div className="space-y-2">
            <Label>Options (select correct answer)</Label>
            <RadioGroup
              value={question.correctAnswer as string}
              onValueChange={(value) => onUpdate({ correctAnswer: value })}
            >
              {question.options?.map((option, i) => (
                <div key={i} className="flex items-center gap-2">
                  <RadioGroupItem value={option} id={`${question.id}-option-${i}`} disabled={!option} />
                  <Input
                    placeholder={`Option ${i + 1}`}
                    value={option}
                    onChange={(e) => updateOption(i, e.target.value)}
                    className="flex-1"
                  />
                </div>
              ))}
            </RadioGroup>
          </div>
        )}

        {/* Multi-Select */}
        {question.type === "multi-select" && (
          <div className="space-y-2">
            <Label>Options (check all correct answers)</Label>
            {question.options?.map((option, i) => (
              <div key={i} className="flex items-center gap-2">
                <Checkbox
                  checked={(question.correctAnswer as string[])?.includes(option)}
                  onCheckedChange={() => toggleMultiSelectAnswer(option)}
                  disabled={!option}
                />
                <Input
                  placeholder={`Option ${i + 1}`}
                  value={option}
                  onChange={(e) => updateOption(i, e.target.value)}
                  className="flex-1"
                />
              </div>
            ))}
          </div>
        )}

        {/* True/False */}
        {question.type === "true-false" && (
          <div className="space-y-2">
            <Label>Correct Answer</Label>
            <RadioGroup
              value={question.correctAnswer as string}
              onValueChange={(value) => onUpdate({ correctAnswer: value })}
            >
              <div className="flex items-center gap-2">
                <RadioGroupItem value="true" id={`${question.id}-true`} />
                <Label htmlFor={`${question.id}-true`}>True</Label>
              </div>
              <div className="flex items-center gap-2">
                <RadioGroupItem value="false" id={`${question.id}-false`} />
                <Label htmlFor={`${question.id}-false`}>False</Label>
              </div>
            </RadioGroup>
          </div>
        )}

        {/* Short Answer */}
        {question.type === "short-answer" && (
          <div className="space-y-2">
            <Label>Expected Answer (for grading reference)</Label>
            <Input
              placeholder="Enter the expected answer"
              value={(question.correctAnswer as string) || ""}
              onChange={(e) => onUpdate({ correctAnswer: e.target.value })}
            />
          </div>
        )}

        {/* Points */}
        <div className="space-y-2">
          <Label htmlFor={`points-${question.id}`}>Points</Label>
          <Input
            id={`points-${question.id}`}
            type="number"
            min="1"
            value={question.points}
            onChange={(e) => onUpdate({ points: Number.parseInt(e.target.value) || 1 })}
            className="w-24"
          />
        </div>
      </CardContent>
    </Card>
  )
}
