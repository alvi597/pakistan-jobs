import { BookOpen, FileText, Clock, Download } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"

export default function PPSCGeneralKnowledgePapersPage() {
  const papers = [
    {
      id: 1,
      year: "2023",
      title: "PPSC General Knowledge Exam",
      questions: 100,
      time: "120 minutes",
      download: "/papers/ppsc/general/2023.pdf"
    },
    {
      id: 2,
      year: "2022",
      title: "PPSC General Knowledge Exam",
      questions: 100,
      time: "120 minutes",
      download: "/papers/ppsc/general/2022.pdf"
    },
    {
      id: 3,
      year: "2021",
      title: "PPSC General Knowledge Exam",
      questions: 100,
      time: "120 minutes",
      download: "/papers/ppsc/general/2021.pdf"
    },
    {
      id: 4,
      year: "2020",
      title: "PPSC General Knowledge Exam",
      questions: 100,
      time: "120 minutes",
      download: "/papers/ppsc/general/2020.pdf"
    },
    {
      id: 5,
      year: "2019",
      title: "PPSC General Knowledge Exam",
      questions: 100,
      time: "120 minutes",
      download: "/papers/ppsc/general/2019.pdf"
    }
  ]

  const sampleQuestions = [
    {
      id: 1,
      question: "Which is the longest river in Pakistan?",
      options: [
        "Indus River",
        "Jhelum River",
        "Chenab River",
        "Ravi River"
      ],
      answer: "Indus River"
    },
    {
      id: 2,
      question: "When did Pakistan become a republic?",
      options: [
        "1947",
        "1956",
        "1971",
        "1973"
      ],
      answer: "1956"
    },
    {
      id: 3,
      question: "What is the capital of Pakistan?",
      options: [
        "Karachi",
        "Lahore",
        "Islamabad",
        "Rawalpindi"
      ],
      answer: "Islamabad"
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
            <span className="text-foreground">General Knowledge</span>
          </nav>
        </div>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <BookOpen className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">PPSC General Knowledge Papers</h1>
              <p className="text-muted-foreground">
                Prepare for PPSC CSS and other exams with General Knowledge questions
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <FileText className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">30</div>
              <div className="text-sm text-muted-foreground">Total Papers</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <BookOpen className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">3000+</div>
              <div className="text-sm text-muted-foreground">Questions</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Clock className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">96%</div>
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
            <CardTitle>General Knowledge Study Tips for PPSC</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-2">Key Areas to Focus On:</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  <li>Pakistan Affairs and Current Events</li>
                  <li>Everyday Science and Scientific Principles</li>
                  <li>Geography of Pakistan and the World</li>
                  <li>History of Pakistan and Independence Movement</li>
                  <li>Constitution of Pakistan and Governance</li>
                  <li>International Affairs and Organizations</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Preparation Strategy:</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  <li>Read newspapers daily for current affairs</li>
                  <li>Focus on Pakistan's history and geography</li>
                  <li>Memorize important dates and facts</li>
                  <li>Practice MCQs regularly</li>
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
                Get access to all PPSC General Knowledge papers, detailed solutions, and study guides.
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