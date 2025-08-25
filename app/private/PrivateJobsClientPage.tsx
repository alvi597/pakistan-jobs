"use client"

import { useState } from "react"
import { Search, MapPin, Building2, SlidersHorizontal, Clock, DollarSign, TrendingUp, Briefcase } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"

export default function PrivateJobsClientPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [locationFilter, setLocationFilter] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  // Mock private jobs data
  const privateJobs = [
    {
      id: 1,
      title: "Software Engineer",
      company: "Systems Limited",
      location: "Karachi, Sindh",
      type: "Full-time",
      experience: "2-4 years",
      salary: "Rs 80,000 - 120,000",
      posted: "1 day ago",
      deadline: "30 days left",
      description: "Join our dynamic team as a Software Engineer working on cutting-edge projects.",
      requirements: ["BS Computer Science", "React/Node.js", "3+ years experience"],
      category: "Technology",
      companySize: "1000+ employees",
    },
    {
      id: 2,
      title: "Branch Manager",
      company: "HBL Bank",
      location: "Islamabad",
      type: "Full-time",
      experience: "5-8 years",
      salary: "Rs 150,000 - 200,000",
      posted: "2 days ago",
      deadline: "20 days left",
      description: "Lead and manage branch operations for one of Pakistan's leading banks.",
      requirements: ["MBA/Masters", "5+ years banking", "Leadership skills"],
      category: "Banking",
      companySize: "10000+ employees",
    },
    {
      id: 3,
      title: "Marketing Manager",
      company: "Unilever Pakistan",
      location: "Karachi, Sindh",
      type: "Full-time",
      experience: "4-6 years",
      salary: "Rs 100,000 - 150,000",
      posted: "3 days ago",
      deadline: "25 days left",
      description: "Drive marketing strategies for leading FMCG brands in Pakistan market.",
      requirements: ["MBA Marketing", "4+ years experience", "Brand management"],
      category: "Marketing",
      companySize: "5000+ employees",
    },
    {
      id: 4,
      title: "Sales Executive",
      company: "Packages Limited",
      location: "Lahore, Punjab",
      type: "Full-time",
      experience: "1-3 years",
      salary: "Rs 45,000 - 65,000",
      posted: "4 days ago",
      deadline: "15 days left",
      description: "Drive sales growth and build client relationships in the packaging industry.",
      requirements: ["Bachelor's degree", "Sales experience", "Communication skills"],
      category: "Sales",
      companySize: "1000+ employees",
    },
    {
      id: 5,
      title: "Data Analyst",
      company: "Jazz (VEON Pakistan)",
      location: "Islamabad",
      type: "Full-time",
      experience: "2-4 years",
      salary: "Rs 70,000 - 100,000",
      posted: "5 days ago",
      deadline: "22 days left",
      description: "Analyze data to drive business insights and strategic decisions.",
      requirements: ["Statistics/Math degree", "Python/SQL", "Data visualization"],
      category: "Analytics",
      companySize: "5000+ employees",
    },
    {
      id: 6,
      title: "HR Manager",
      company: "Engro Corporation",
      location: "Karachi, Sindh",
      type: "Full-time",
      experience: "5-7 years",
      salary: "Rs 120,000 - 160,000",
      posted: "1 week ago",
      deadline: "18 days left",
      description: "Lead HR operations and talent management for a leading conglomerate.",
      requirements: ["MBA HR", "5+ years HR experience", "SHRM certification"],
      category: "Human Resources",
      companySize: "10000+ employees",
    },
  ]

  const provinces = ["All Provinces", "Punjab", "Sindh", "KPK", "Balochistan", "Islamabad", "Gilgit-Baltistan", "AJK"]
  const industries = [
    "All Industries",
    "Technology",
    "Banking & Finance",
    "Manufacturing",
    "Telecommunications",
    "FMCG",
    "Healthcare",
    "Education",
  ]
  const experienceLevels = ["All Levels", "Entry Level (0-2 years)", "Mid Level (2-5 years)", "Senior Level (5+ years)"]

  const filteredJobs = privateJobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.category.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesLocation =
      !locationFilter ||
      locationFilter === "All Provinces" ||
      job.location.toLowerCase().includes(locationFilter.toLowerCase())
    return matchesSearch && matchesLocation
  })

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/" className="flex items-center space-x-2">
              <Building2 className="h-8 w-8 text-primary" />
              <span className="text-xl font-bold text-foreground">Pakistan Jobs</span>
            </Link>
            <div className="hidden md:flex items-center space-x-6">
              <Link href="/jobs" className="text-muted-foreground hover:text-foreground transition-colors">
                All Jobs
              </Link>
              <Link href="/government" className="text-muted-foreground hover:text-foreground transition-colors">
                Government
              </Link>
              <Link href="/private" className="text-primary font-medium">
                Private
              </Link>
              <Link href="/provinces" className="text-muted-foreground hover:text-foreground transition-colors">
                Provinces
              </Link>
              <Button variant="outline" size="sm">
                Post Job
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <Briefcase className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Private Sector Jobs</h1>
              <p className="text-muted-foreground">
                Explore {privateJobs.length} private sector opportunities across Pakistan
              </p>
            </div>
          </div>
        </div>

        {/* Private Sector Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <div className="text-lg font-semibold text-foreground">Higher Salaries</div>
              <div className="text-sm text-muted-foreground">Competitive packages</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Building2 className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <div className="text-lg font-semibold text-foreground">Innovation</div>
              <div className="text-sm text-muted-foreground">Latest technologies</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Briefcase className="h-8 w-8 text-purple-500 mx-auto mb-2" />
              <div className="text-lg font-semibold text-foreground">Fast Growth</div>
              <div className="text-sm text-muted-foreground">Rapid career progression</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Clock className="h-8 w-8 text-orange-500 mx-auto mb-2" />
              <div className="text-lg font-semibold text-foreground">Flexibility</div>
              <div className="text-sm text-muted-foreground">Remote & hybrid options</div>
            </CardContent>
          </Card>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 mb-4">
            {/* Search Bar */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                placeholder="Search private jobs, companies, or skills..."
                className="pl-10 h-12 text-base"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>

            {/* Location Filter */}
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5 z-10" />
              <Select value={locationFilter} onValueChange={setLocationFilter}>
                <SelectTrigger className="pl-10 h-12 w-full lg:w-48">
                  <SelectValue placeholder="All Provinces" />
                </SelectTrigger>
                <SelectContent>
                  {provinces.map((province) => (
                    <SelectItem key={province} value={province}>
                      {province}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Filter Toggle */}
            <Button
              variant="outline"
              size="lg"
              className="h-12 bg-transparent"
              onClick={() => setShowFilters(!showFilters)}
            >
              <SlidersHorizontal className="h-5 w-5 mr-2" />
              Filters
            </Button>

            <Button size="lg" className="h-12 px-8">
              Search
            </Button>
          </div>

          {/* Advanced Filters */}
          {showFilters && (
            <Card className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <Label className="text-sm font-medium mb-3 block">Industry</Label>
                  <div className="space-y-2">
                    {industries.slice(0, 5).map((industry) => (
                      <div key={industry} className="flex items-center space-x-2">
                        <Checkbox id={industry} />
                        <Label htmlFor={industry} className="text-sm">
                          {industry}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-3 block">Experience Level</Label>
                  <div className="space-y-2">
                    {experienceLevels.map((level) => (
                      <div key={level} className="flex items-center space-x-2">
                        <Checkbox id={level} />
                        <Label htmlFor={level} className="text-sm">
                          {level}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-3 block">Salary Range</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select range" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="0-50000">Rs 0 - 50,000</SelectItem>
                      <SelectItem value="50000-100000">Rs 50,000 - 100,000</SelectItem>
                      <SelectItem value="100000-150000">Rs 100,000 - 150,000</SelectItem>
                      <SelectItem value="150000-200000">Rs 150,000 - 200,000</SelectItem>
                      <SelectItem value="200000+">Rs 200,000+</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Separator className="my-4" />

              <div className="flex justify-between items-center">
                <Button variant="outline">Clear All Filters</Button>
                <Button>Apply Filters</Button>
              </div>
            </Card>
          )}
        </div>

        {/* Results Header */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-muted-foreground">
              Showing {filteredJobs.length} of {privateJobs.length} private sector jobs
            </p>
          </div>
          <Select defaultValue="newest">
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="salary-high">Salary: High to Low</SelectItem>
              <SelectItem value="salary-low">Salary: Low to High</SelectItem>
              <SelectItem value="deadline">Deadline Soon</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Job Listings */}
        <div className="space-y-6">
          {filteredJobs.map((job) => (
            <Card key={job.id} className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <div className="flex gap-2">
                    <Badge variant="secondary">Private</Badge>
                    <Badge variant="outline">{job.category}</Badge>
                    <Badge variant="outline">{job.type}</Badge>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">{job.posted}</div>
                    <div className="text-sm text-destructive font-medium">{job.deadline}</div>
                  </div>
                </div>
                <CardTitle className="text-xl hover:text-primary cursor-pointer">
                  <Link href={`/jobs/${job.id}`}>{job.title}</Link>
                </CardTitle>
                <CardDescription className="text-base">{job.company}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 mr-2" />
                    {job.location}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <DollarSign className="h-4 w-4 mr-2" />
                    {job.salary}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Clock className="h-4 w-4 mr-2" />
                    {job.experience}
                  </div>
                </div>

                <p className="text-muted-foreground mb-4 line-clamp-2">{job.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {job.requirements.map((req, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {req}
                    </Badge>
                  ))}
                </div>

                <div className="flex justify-between items-center">
                  <div className="text-xs text-muted-foreground">{job.companySize}</div>
                  <div className="flex gap-2">
                    <Button variant="outline" asChild>
                      <Link href={`/jobs/${job.id}`}>View Details</Link>
                    </Button>
                    <Button>Apply Now</Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <Button variant="outline" size="lg">
            Load More Jobs
          </Button>
        </div>
      </div>
    </div>
  )
}
