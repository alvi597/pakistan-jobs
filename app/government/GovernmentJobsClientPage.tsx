"use client"

import { useState } from "react"
import { Search, MapPin, Building2, SlidersHorizontal, Clock, DollarSign, Shield, Award } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"

export default function GovernmentJobsClientPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [locationFilter, setLocationFilter] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  // Mock government jobs data
  const governmentJobs = [
    {
      id: 1,
      title: "Assistant Commissioner",
      department: "Government of Punjab",
      location: "Lahore, Punjab",
      grade: "Grade 17",
      salary: "Rs 42,000 - 67,000",
      posted: "2 days ago",
      deadline: "15 days left",
      applicationDeadline: "March 15, 2024",
      vacancies: "50 positions",
      description: "Administrative position in Punjab Civil Service for district management.",
      requirements: ["Bachelor's degree", "CSS/PMS qualified", "2+ years experience"],
      category: "Administration",
    },
    {
      id: 2,
      title: "Medical Officer",
      department: "Ministry of Health",
      location: "Islamabad",
      grade: "Grade 17",
      salary: "Rs 42,000 - 67,000",
      posted: "1 day ago",
      deadline: "20 days left",
      applicationDeadline: "March 20, 2024",
      vacancies: "100 positions",
      description: "Medical Officer positions in federal government hospitals.",
      requirements: ["MBBS degree", "House job completed", "PMDC registration"],
      category: "Healthcare",
    },
    {
      id: 3,
      title: "Primary School Teacher",
      department: "Government of KPK",
      location: "Peshawar, KPK",
      grade: "Grade 14",
      salary: "Rs 25,000 - 40,000",
      posted: "3 days ago",
      deadline: "12 days left",
      applicationDeadline: "March 12, 2024",
      vacancies: "200 positions",
      description: "Teaching positions in government primary schools across KPK.",
      requirements: ["B.Ed degree", "Teaching experience", "Urdu/English fluency"],
      category: "Education",
    },
    {
      id: 4,
      title: "Assistant Director",
      department: "Federal Board of Revenue",
      location: "Karachi, Sindh",
      grade: "Grade 18",
      salary: "Rs 67,000 - 98,000",
      posted: "4 days ago",
      deadline: "25 days left",
      applicationDeadline: "March 25, 2024",
      vacancies: "30 positions",
      description: "Tax administration and revenue collection positions.",
      requirements: ["Masters degree", "CSS qualified", "3+ years experience"],
      category: "Finance",
    },
    {
      id: 5,
      title: "Sub Inspector Police",
      department: "Punjab Police",
      location: "Multiple Cities, Punjab",
      grade: "Grade 14",
      salary: "Rs 25,000 - 40,000",
      posted: "5 days ago",
      deadline: "18 days left",
      applicationDeadline: "March 18, 2024",
      vacancies: "500 positions",
      description: "Law enforcement positions in Punjab Police Department.",
      requirements: ["Intermediate", "Physical fitness", "Age 18-25 years"],
      category: "Law Enforcement",
    },
    {
      id: 6,
      title: "Agriculture Officer",
      department: "Government of Balochistan",
      location: "Quetta, Balochistan",
      grade: "Grade 16",
      salary: "Rs 32,000 - 52,000",
      posted: "1 week ago",
      deadline: "10 days left",
      applicationDeadline: "March 10, 2024",
      vacancies: "75 positions",
      description: "Agricultural extension and development positions.",
      requirements: ["BSc Agriculture", "Field experience", "Local language"],
      category: "Agriculture",
    },
  ]

  const provinces = ["All Provinces", "Punjab", "Sindh", "KPK", "Balochistan", "Islamabad", "Gilgit-Baltistan", "AJK"]
  const departments = [
    "All Departments",
    "Civil Service",
    "Health Department",
    "Education Department",
    "Police Department",
    "Revenue Department",
    "Agriculture Department",
  ]
  const grades = ["All Grades", "Grade 1-5", "Grade 6-10", "Grade 11-15", "Grade 16-20", "Grade 21-22"]

  const filteredJobs = governmentJobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.department.toLowerCase().includes(searchQuery.toLowerCase()) ||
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
              <Link href="/government" className="text-primary font-medium">
                Government
              </Link>
              <Link href="/private" className="text-muted-foreground hover:text-foreground transition-colors">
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
              <Shield className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Government Jobs</h1>
              <p className="text-muted-foreground">
                Discover {governmentJobs.length} government job opportunities across Pakistan
              </p>
            </div>
          </div>
        </div>

        {/* Government Job Benefits */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <Shield className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <div className="text-lg font-semibold text-foreground">Job Security</div>
              <div className="text-sm text-muted-foreground">Permanent positions</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Award className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <div className="text-lg font-semibold text-foreground">Benefits</div>
              <div className="text-sm text-muted-foreground">Medical & pension</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Building2 className="h-8 w-8 text-purple-500 mx-auto mb-2" />
              <div className="text-lg font-semibold text-foreground">Career Growth</div>
              <div className="text-sm text-muted-foreground">Promotion opportunities</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Clock className="h-8 w-8 text-orange-500 mx-auto mb-2" />
              <div className="text-lg font-semibold text-foreground">Work-Life Balance</div>
              <div className="text-sm text-muted-foreground">Fixed working hours</div>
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
                placeholder="Search government jobs, departments, or positions..."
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
                  <Label className="text-sm font-medium mb-3 block">Department</Label>
                  <div className="space-y-2">
                    {departments.slice(0, 5).map((dept) => (
                      <div key={dept} className="flex items-center space-x-2">
                        <Checkbox id={dept} />
                        <Label htmlFor={dept} className="text-sm">
                          {dept}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-3 block">Grade</Label>
                  <div className="space-y-2">
                    {grades.map((grade) => (
                      <div key={grade} className="flex items-center space-x-2">
                        <Checkbox id={grade} />
                        <Label htmlFor={grade} className="text-sm">
                          {grade}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-3 block">Category</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="administration">Administration</SelectItem>
                      <SelectItem value="healthcare">Healthcare</SelectItem>
                      <SelectItem value="education">Education</SelectItem>
                      <SelectItem value="law-enforcement">Law Enforcement</SelectItem>
                      <SelectItem value="finance">Finance</SelectItem>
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
              Showing {filteredJobs.length} of {governmentJobs.length} government jobs
            </p>
          </div>
          <Select defaultValue="deadline">
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="deadline">Deadline Soon</SelectItem>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="grade-high">Grade: High to Low</SelectItem>
              <SelectItem value="grade-low">Grade: Low to High</SelectItem>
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
                    <Badge variant="default">Government</Badge>
                    <Badge variant="outline">{job.category}</Badge>
                    <Badge variant="secondary">{job.grade}</Badge>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">{job.posted}</div>
                    <div className="text-sm text-destructive font-medium">{job.deadline}</div>
                  </div>
                </div>
                <CardTitle className="text-xl hover:text-primary cursor-pointer">
                  <Link href={`/jobs/${job.id}`}>{job.title}</Link>
                </CardTitle>
                <CardDescription className="text-base">{job.department}</CardDescription>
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
                    {job.vacancies}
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
                  <Button variant="outline" asChild>
                    <Link href={`/jobs/${job.id}`}>View Details</Link>
                  </Button>
                  <Button>Apply Now</Button>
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
