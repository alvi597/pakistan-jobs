import { BookOpen, FileText, Clock, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"

export default function PPSCPhysicsPapersPage() {
  const papers = [
    {
      id: 1,
      year: "2023",
      title: "PPSC Physics Lecturer Exam",
      questions: 100,
      time: "120 minutes",
      download: "/papers/ppsc/physics/2023.pdf"
    },
    {
      id: 2,
      year: "2022",
      title: "PPSC Physics Lecturer Exam",
      questions: 100,
      time: "120 minutes",
      download: "/papers/ppsc/physics/2022.pdf"
    },
    {
      id: 3,
      year: "2021",
      title: "PPSC Physics Lecturer Exam",
      questions: 100,
      time: "120 minutes",
      download: "/papers/ppsc/physics/2021.pdf"
    },
    {
      id: 4,
      year: "2020",
      title: "PPSC Physics Lecturer Exam",
      questions: 100,
      time: "120 minutes",
      download: "/papers/ppsc/physics/2020.pdf"
    },
    {
      id: 5,
      year: "2019",
      title: "PPSC Physics Lecturer Exam",
      questions: 100,
      time: "120 minutes",
      download: "/papers/ppsc/physics/2019.pdf"
    }
  ]

  const sampleQuestions = [
    {
      id: 1,
      question: "What is the SI unit of electric charge?",
      options: [
        "Ampere",
        "Volt",
        "Coulomb",
        "Ohm"
      ],
      answer: "Coulomb"
    },
    {
      id: 2,
      question: "Which law states that the force between two point charges is inversely proportional to the square of the distance between them?",
      options: [
        "Ohm's Law",
        "Coulomb's Law",
        "Faraday's Law",
        "Gauss's Law"
      ],
      answer: "Coulomb's Law"
    },
    {
      id: 3,
      question: "What is the speed of light in vacuum?",
      options: [
        "3 × 10^6 m/s",
        "3 × 10^8 m/s",
        "3 × 10^10 m/s",
        "3 × 10^12 m/s"
      ],
      answer: "3 × 10^8 m/s"
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <nav className="text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/ppsc-papers" className="hover:text-foreground">
              PPSC Papers
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">Physics</span>
          </nav>
        </div>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <BookOpen className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">PPSC Physics Papers</h1>
              <p className="text-muted-foreground">
                Prepare for PPSC Physics Lecturer and other physics-related positions
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <FileText className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">18</div>
              <div className="text-sm text-muted-foreground">Total Papers</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <BookOpen className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">1800+</div>
              <div className="text-sm text-muted-foreground">Questions</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Clock className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">94%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </CardContent>
          </Card>
        </div>

        {/* Papers List */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Available Papers</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {papers.map((paper) => (
              <Card key={paper.id} className="hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg">{paper.title}</CardTitle>
                  <CardDescription>{paper.year}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm text-muted-foreground mb-4">
                    <div className="flex justify-between">
                      <span>Questions:</span>
                      <span className="font-medium">{paper.questions}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Time:</span>
                      <span className="font-medium">{paper.time}</span>
                    </div>
                  </div>
                  <Button className="w-full" asChild>
                    <Link href={paper.download}>
                      <Download className="h-4 w-4 mr-2" />
                      Download PDF
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Sample Questions */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Sample Questions</h2>
          <div className="space-y-6">
            {sampleQuestions.map((q, index) => (
              <Card key={q.id}>
                <CardHeader>
                  <CardTitle className="text-lg">Question {index + 1}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="mb-4 font-medium">{q.question}</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {q.options.map((option, i) => (
                      <div key={i} className="border rounded p-3 text-sm">
                        <span className="font-medium mr-2">({String.fromCharCode(65 + i)})</span>
                        {option}
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded">
                    <span className="font-medium text-green-700">Correct Answer: </span>
                    <span className="text-green-700">{q.answer}</span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Study Tips */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle>Physics Study Tips for PPSC</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-2">Core Subjects to Focus On:</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  <li>Classical Mechanics</li>
                  <li>Electromagnetism</li>
                  <li>Thermodynamics</li>
                  <li>Quantum Mechanics</li>
                  <li>Optics and Waves</li>
                  <li>Modern Physics</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Preparation Strategy:</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  <li>Practice numerical problems daily</li>
                  <li>Focus on fundamental concepts</li>
                  <li>Memorize important formulas</li>
                  <li>Time yourself during practice sessions</li>
                  <li>Review mistakes and understand concepts</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">Download Complete Study Material</h3>
              <p className="text-muted-foreground mb-6">
                Get access to all PPSC Physics papers, detailed solutions, and study guides.
              </p>
              <Button size="lg">
                Get Premium Access
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      <Footer />
    </div>
  )
}