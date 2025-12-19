import { QuizBuilderForm } from "@/components/quiz-builder-form"

export default function BuilderPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Create Your Quiz</h1>
            <p className="text-muted-foreground">
              Build an engaging quiz with multiple question types and customize settings.
            </p>
          </div>
          <QuizBuilderForm />
        </div>
      </div>
    </div>
  )
}
