import Link from "next/link"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { BarChart3, TrendingUp, Award, Clock, Target, Calendar, ChevronRight, Plus } from "lucide-react"
import { Progress } from "@/components/ui/progress"

// Mock data - will be replaced with database queries
const mockStats = {
  totalQuizzes: 12,
  averageScore: 85,
  totalTimeSpent: 145,
  bestStreak: 7,
}

const mockRecentQuizzes = [
  {
    id: "1",
    title: "JavaScript Fundamentals",
    score: 80,
    totalPoints: 100,
    completedAt: "2025-01-15",
  },
  {
    id: "2",
    title: "World Geography",
    score: 90,
    totalPoints: 100,
    completedAt: "2025-01-14",
  },
  {
    id: "3",
    title: "Marketing 101",
    score: 85,
    totalPoints: 100,
    completedAt: "2025-01-13",
  },
]

const mockCreatedQuizzes = [
  {
    id: "c1",
    title: "My Custom Quiz",
    questionCount: 15,
    timesAttempted: 23,
  },
  {
    id: "c2",
    title: "Employee Training Quiz",
    questionCount: 20,
    timesAttempted: 45,
  },
]

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-2">Dashboard</h1>
            <p className="text-muted-foreground">Track your progress and performance</p>
          </div>

          {/* Stats Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Total Quizzes</CardTitle>
                <BarChart3 className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{mockStats.totalQuizzes}</div>
                <p className="text-xs text-muted-foreground mt-1">Completed</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Average Score</CardTitle>
                <TrendingUp className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{mockStats.averageScore}%</div>
                <p className="text-xs text-green-600 mt-1">+5% from last week</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Time Spent</CardTitle>
                <Clock className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{mockStats.totalTimeSpent}</div>
                <p className="text-xs text-muted-foreground mt-1">Minutes total</p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">Best Streak</CardTitle>
                <Award className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{mockStats.bestStreak}</div>
                <p className="text-xs text-muted-foreground mt-1">Days in a row</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-2 gap-6">
            {/* Recent Quizzes */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Recent Quizzes</CardTitle>
                  <Link href="/quizzes">
                    <Button variant="ghost" size="sm">
                      View All
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </Link>
                </div>
                <CardDescription>Your latest quiz attempts</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockRecentQuizzes.map((quiz) => (
                  <div key={quiz.id} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Target className="h-4 w-4 text-muted-foreground" />
                        <span className="font-medium text-foreground">{quiz.title}</span>
                      </div>
                      <span className="text-sm font-medium text-foreground">
                        {quiz.score}/{quiz.totalPoints}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <Progress value={(quiz.score / quiz.totalPoints) * 100} className="flex-1 mr-4" />
                      <span className="text-xs text-muted-foreground flex items-center gap-1">
                        <Calendar className="h-3 w-3" />
                        {quiz.completedAt}
                      </span>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Created Quizzes */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle>Your Quizzes</CardTitle>
                  <Link href="/builder">
                    <Button variant="ghost" size="sm">
                      <Plus className="h-4 w-4 mr-1" />
                      New Quiz
                    </Button>
                  </Link>
                </div>
                <CardDescription>Quizzes you've created</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {mockCreatedQuizzes.map((quiz) => (
                  <div key={quiz.id} className="flex items-center justify-between p-3 rounded-lg border border-border">
                    <div>
                      <p className="font-medium text-foreground">{quiz.title}</p>
                      <p className="text-sm text-muted-foreground">{quiz.questionCount} questions</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium text-foreground">{quiz.timesAttempted}</p>
                      <p className="text-xs text-muted-foreground">attempts</p>
                    </div>
                  </div>
                ))}
                <Link href="/builder">
                  <Button variant="outline" className="w-full bg-transparent">
                    Create New Quiz
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}
