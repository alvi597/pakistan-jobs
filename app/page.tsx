import { Search, MapPin, Building2, Users, TrendingUp, Star, BookOpen } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"

export default function HomePage() {
  const provinces = [
    { name: "Punjab", jobs: "2,450", color: "bg-blue-100 text-blue-800" },
    { name: "Sindh", jobs: "1,890", color: "bg-green-100 text-green-800" },
    { name: "KPK", jobs: "1,230", color: "bg-purple-100 text-purple-800" },
    { name: "Balochistan", jobs: "890", color: "bg-orange-100 text-orange-800" },
    { name: "Islamabad", jobs: "1,560", color: "bg-red-100 text-red-800" },
  ]

  const jobCategories = [
    {
      title: "Government Jobs",
      count: "3,200+",
      icon: Building2,
      description: "Federal, Provincial & Local Government positions",
    },
    {
      title: "Private Sector",
      count: "4,800+",
      icon: Users,
      description: "Corporate and private company opportunities",
    },
    {
      title: "Banking & Finance",
      count: "890+",
      icon: TrendingUp,
      description: "Banking, insurance and financial services",
    },
    { title: "Education", count: "1,200+", icon: Star, description: "Teaching and academic positions" },
  ]

  const featuredJobs = [
    {
      title: "Assistant Commissioner",
      company: "Government of Punjab",
      location: "Lahore, Punjab",
      type: "Government",
      salary: "Grade 17",
      posted: "2 days ago",
    },
    {
      title: "Software Engineer",
      company: "Systems Limited",
      location: "Karachi, Sindh",
      type: "Private",
      salary: "Rs 80,000 - 120,000",
      posted: "1 day ago",
    },
    {
      title: "Branch Manager",
      company: "HBL Bank",
      location: "Islamabad",
      type: "Private",
      salary: "Rs 150,000+",
      posted: "3 days ago",
    },
  ]

  const examPrepSections = [
    {
      title: "PPSC Papers",
      description: "Past papers for Punjab Public Service Commission exams",
      icon: BookOpen,
      link: "/ppsc-papers",
      color: "bg-blue-500",
    },
    {
      title: "FPSC Papers",
      description: "Past papers for Federal Public Service Commission exams",
      icon: BookOpen,
      link: "/fpsc-papers",
      color: "bg-green-500",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Find Your Dream Job in
            <span className="text-primary block">Pakistan</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover thousands of government and private job opportunities across all provinces. Your career journey
            starts here.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-12">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input placeholder="Search jobs, companies, or keywords..." className="pl-10 h-12 text-base" />
              </div>
              <div className="relative">
                <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
                <Input placeholder="Location" className="pl-10 h-12 text-base sm:w-48" />
              </div>
              <Button size="lg" className="h-12 px-8">
                Search Jobs
              </Button>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">8,000+</div>
              <div className="text-sm text-muted-foreground">Active Jobs</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">500+</div>
              <div className="text-sm text-muted-foreground">Companies</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">50,000+</div>
              <div className="text-sm text-muted-foreground">Job Seekers</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-primary">95%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Province-wise Jobs */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Jobs by Province</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore job opportunities in your province. Click on any province to see available positions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {provinces.map((province) => (
              <Link key={province.name} href={`/province/${province.name.toLowerCase()}`}>
                <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer group">
                  <CardContent className="p-6 text-center">
                    <div className="mb-4">
                      <MapPin className="h-12 w-12 text-primary mx-auto group-hover:scale-110 transition-transform" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-2">{province.name}</h3>
                    <Badge className={province.color}>{province.jobs} Jobs</Badge>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Job Categories */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Browse by Category</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Find opportunities in your field of expertise across government and private sectors.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {jobCategories.map((category) => (
              <Card key={category.title} className="hover:shadow-lg transition-all duration-300 group cursor-pointer">
                <CardHeader className="text-center">
                  <category.icon className="h-12 w-12 text-primary mx-auto mb-4 group-hover:scale-110 transition-transform" />
                  <CardTitle className="text-lg">{category.title}</CardTitle>
                  <CardDescription>{category.description}</CardDescription>
                </CardHeader>
                <CardContent className="text-center">
                  <Badge variant="secondary" className="text-sm font-semibold">
                    {category.count}
                  </Badge>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Exam Preparation Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-muted/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Exam Preparation</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Prepare for competitive exams with past papers and study materials.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {examPrepSections.map((section) => (
              <Link key={section.title} href={section.link}>
                <Card className="hover:shadow-lg transition-all duration-300 cursor-pointer group">
                  <CardContent className="p-6">
                    <div className="flex items-center mb-4">
                      <div className={`p-3 rounded-full ${section.color} text-white mr-4`}>
                        <section.icon className="h-6 w-6" />
                      </div>
                      <div>
                        <CardTitle className="text-xl">{section.title}</CardTitle>
                        <CardDescription>{section.description}</CardDescription>
                      </div>
                    </div>
                    <Button variant="outline" className="w-full">
                      Explore Papers
                    </Button>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Featured Jobs</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Latest job openings from top employers across Pakistan.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredJobs.map((job, index) => (
              <Card key={index} className="hover:shadow-lg transition-all duration-300">
                <CardHeader>
                  <div className="flex justify-between items-start mb-2">
                    <Badge variant={job.type === "Government" ? "default" : "secondary"}>{job.type}</Badge>
                    <span className="text-sm text-muted-foreground">{job.posted}</span>
                  </div>
                  <CardTitle className="text-lg">{job.title}</CardTitle>
                  <CardDescription>{job.company}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-2" />
                      {job.location}
                    </div>
                    <div className="text-sm font-semibold text-foreground">{job.salary}</div>
                  </div>
                  <Button className="w-full">View Details</Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-8">
            <Button variant="outline" size="lg">
              View All Jobs
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  )
}
