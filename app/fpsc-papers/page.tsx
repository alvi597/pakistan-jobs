import { BookOpen, FileText, Clock, Download, Calculator, FlaskConical, Leaf, User, Languages } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"

export default function FPSCPapersPage() {
  const subjects = [
    {
      id: 1,
      title: "Mathematics",
      icon: Calculator,
      description: "Lecturer and subject specialist positions",
      papers: 18,
      color: "bg-blue-100 text-blue-800",
      link: "/fpsc-papers/math"
    },
    {
      id: 2,
      title: "Physics",
      icon: FileText,
      description: "Lecturer and subject specialist positions",
      papers: 15,
      color: "bg-green-100 text-green-800",
      link: "/fpsc-papers/physics"
    },
    {
      id: 3,
      title: "Chemistry",
      icon: FlaskConical,
      description: "Lecturer and subject specialist positions",
      papers: 16,
      color: "bg-purple-100 text-purple-800",
      link: "/fpsc-papers/chemistry"
    },
    {
      id: 4,
      title: "Biology",
      icon: Leaf,
      description: "Lecturer and subject specialist positions",
      papers: 14,
      color: "bg-orange-100 text-orange-800",
      link: "/fpsc-papers/biology"
    },
    {
      id: 5,
      title: "General Knowledge",
      icon: BookOpen,
      description: "CSS and other competitive exams",
      papers: 25,
      color: "bg-red-100 text-red-800",
      link: "/fpsc-papers/general"
    },
    {
      id: 6,
      title: "English",
      icon: Languages,
      description: "Lecturer and English subject positions",
      papers: 12,
      color: "bg-indigo-100 text-indigo-800",
      link: "/fpsc-papers/english"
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
            <span className="text-foreground">FPSC Papers</span>
          </nav>
        </div>

        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <BookOpen className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">FPSC Papers</h1>
              <p className="text-muted-foreground">
                Past papers and study materials for Federal Public Service Commission exams
              </p>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <FileText className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">100+</div>
              <div className="text-sm text-muted-foreground">Total Papers</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <BookOpen className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">10000+</div>
              <div className="text-sm text-muted-foreground">Questions</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Clock className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">6</div>
              <div className="text-sm text-muted-foreground">Subjects</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Download className="h-8 w-8 text-orange-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">92%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </CardContent>
          </Card>
        </div>

        {/* Subjects Grid */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6">Available Subjects</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {subjects.map((subject) => (
              <Link key={subject.id} href={subject.link}>
                <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer group">
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <subject.icon className="h-8 w-8 text-primary" />
                      <Badge className={subject.color}>{subject.papers} Papers</Badge>
                    </div>
                    <CardTitle className="text-lg mt-2">{subject.title}</CardTitle>
                    <CardDescription>{subject.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button variant="outline" className="w-full">
                      View Papers
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>

        {/* Study Tips */}
        <Card className="mb-12">
          <CardHeader>
            <CardTitle>FPSC Exam Preparation Tips</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-2">Key Preparation Strategies:</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  <li>Practice previous years' papers regularly</li>
                  <li>Focus on General Knowledge and Current Affairs</li>
                  <li>Memorize important dates and facts</li>
                  <li>Time yourself during practice sessions</li>
                  <li>Review mistakes and understand concepts</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Subject-Specific Tips:</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm text-muted-foreground">
                  <li>For Math: Practice numerical problems daily</li>
                  <li>For Science: Focus on concepts and diagrams</li>
                  <li>For English: Read newspapers and practice grammar</li>
                  <li>For GK: Stay updated with current events</li>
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
                Get access to all FPSC papers, detailed solutions, and study guides.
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