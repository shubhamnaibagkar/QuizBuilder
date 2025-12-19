import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle, BarChart3, Users, Zap } from "lucide-react"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-foreground">
              QuizBuilder
            </Link>
            <div className="flex items-center gap-4">
              <Link href="/quizzes">
                <Button variant="ghost">Browse Quizzes</Button>
              </Link>
              <Link href="/login">
                <Button variant="ghost">Login</Button>
              </Link>
              <Link href="/signup">
                <Button>Get Started</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl font-bold text-foreground mb-6 text-balance">
            Create Engaging Quizzes and Assessments in Minutes
          </h1>
          <p className="text-xl text-muted-foreground mb-8 text-pretty">
            Build professional quizzes for education, training, or fun. Support for multiple choice, true/false, short
            answer, and multi-select questions with powerful analytics.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href="/builder">
              <Button size="lg" className="text-lg px-8">
                Start Building
              </Button>
            </Link>
            <Link href="/quizzes">
              <Button size="lg" variant="outline" className="text-lg px-8 bg-transparent">
                Take a Quiz
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardHeader>
              <CheckCircle className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Multiple Question Types</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Create diverse assessments with multiple choice, true/false, short answer, and multi-select questions.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <BarChart3 className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Advanced Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Track performance with detailed analytics, scores, and insights to measure learning outcomes.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Users className="h-10 w-10 text-primary mb-2" />
              <CardTitle>For Everyone</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Perfect for educators, businesses, content creators, and personal use. Built for all skill levels.
              </CardDescription>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <Zap className="h-10 w-10 text-primary mb-2" />
              <CardTitle>Quick & Easy</CardTitle>
            </CardHeader>
            <CardContent>
              <CardDescription>
                Intuitive interface lets you create professional quizzes in minutes, not hours.
              </CardDescription>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Use Cases */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-bold text-center text-foreground mb-12">Built for Every Use Case</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Educators & Teachers</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Create assessments, homework, and practice tests. Track student progress and identify learning gaps.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Businesses & HR</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Build training modules, employee assessments, and certification tests. Monitor team performance.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Content Creators</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Engage your audience with interactive quizzes. Boost engagement and gather valuable insights.
                </CardDescription>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Personal Use</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription>
                  Create fun quizzes for friends and family. Perfect for trivia nights, study groups, or entertainment.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="max-w-3xl mx-auto text-center bg-primary text-primary-foreground rounded-lg p-12">
          <h2 className="text-4xl font-bold mb-4">Ready to Get Started?</h2>
          <p className="text-lg mb-8 opacity-90">Join thousands of users creating engaging quizzes and assessments.</p>
          <Link href="/signup">
            <Button size="lg" variant="secondary" className="text-lg px-8">
              Create Your First Quiz
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <p>&copy; 2025 QuizBuilder. All rights reserved.</p>
            <div className="flex gap-6">
              <Link href="/about" className="hover:text-foreground transition-colors">
                About
              </Link>
              <Link href="/privacy" className="hover:text-foreground transition-colors">
                Privacy
              </Link>
              <Link href="/terms" className="hover:text-foreground transition-colors">
                Terms
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
