"use client"

import { useState, useEffect } from "react"
import { Search, MapPin, SlidersHorizontal, Clock, DollarSign } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import Link from "next/link"

interface Job {
  id?: number
  title: string
  company: string
  companyName: string
  location: string
  province?: string
  city?: string
  type: string
  sector?: string
  category: string
  categorySlug?: string
  salary: string
  salaryMin?: number
  salaryMax?: number
  salaryCurrency?: string
  salaryPeriod?: string
  posted: string
  postedDate?: string
  deadline: string
  applicationDeadline?: string
  description: string
  requirements: string[]
  sourceUrl: string
  sourceJobId: string
}

export default function JobsPage() {
  const [jobs, setJobs] = useState<Job[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState("")
  const [locationFilter, setLocationFilter] = useState("")
  const [showFilters, setShowFilters] = useState(false)

  // Fetch jobs when component mounts
  useEffect(() => {
    const fetchJobs = async () => {
      try {
        setLoading(true)
        const response = await fetch('/api/jobs')
        const data = await response.json()
        
        if (data.success) {
          // Transform the job data to match our interface
          const transformedJobs = data.jobs.map((job: any, index: number) => ({
            id: index + 1,
            title: job.title,
            company: job.companyName || job.company,
            companyName: job.companyName || job.company,
            location: job.city && job.province ? `${job.city}, ${job.province}` : (job.location || "Pakistan"),
            province: job.province,
            city: job.city,
            type: job.sector === "government" ? "Government" : "Private",
            sector: job.sector,
            category: job.categorySlug?.replace("-", " ").replace(/\b\w/g, (l: string) => l.toUpperCase()) || "General",
            categorySlug: job.categorySlug,
            salary: job.salaryMin && job.salaryMax ? 
              `Rs ${job.salaryMin.toLocaleString()} - ${job.salaryMax.toLocaleString()}` : 
              "Competitive",
            salaryMin: job.salaryMin,
            salaryMax: job.salaryMax,
            salaryCurrency: job.salaryCurrency,
            salaryPeriod: job.salaryPeriod,
            posted: job.postedDate ? formatDate(job.postedDate) : "Recently posted",
            postedDate: job.postedDate,
            deadline: job.applicationDeadline ? `Deadline: ${formatDate(job.applicationDeadline)}` : "Check details",
            applicationDeadline: job.applicationDeadline,
            description: job.description || "No description available",
            requirements: Array.isArray(job.requirements) ? job.requirements : (job.requirements ? [job.requirements] : ["See job details"]),
            sourceUrl: job.sourceUrl,
            sourceJobId: job.sourceJobId
          }))
          
          setJobs(transformedJobs)
        } else {
          setError(data.error || 'Failed to fetch jobs')
        }
      } catch (err) {
        setError('Failed to fetch jobs')
        console.error('Error fetching jobs:', err)
      } finally {
        setLoading(false)
      }
    }

    fetchJobs()
  }, [])

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })
  }

  const provinces = ["All Provinces", "Punjab", "Sindh", "KPK", "Balochistan", "Islamabad", "Gilgit-Baltistan", "AJK"]
  const jobTypes = ["All Types", "Government", "Private", "Semi-Government", "NGO"]
  const categories = [
    "All Categories",
    "Administration",
    "Technology",
    "Banking",
    "Education",
    "Healthcare",
    "Marketing",
    "Engineering",
  ]

  const filteredJobs = jobs.filter((job) => {
    const matchesSearch =
      job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.category.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesLocation =
      !locationFilter ||
      locationFilter === "All Provinces" ||
      (job.province && job.province.toLowerCase().includes(locationFilter.toLowerCase())) ||
      job.location.toLowerCase().includes(locationFilter.toLowerCase())
    return matchesSearch && matchesLocation
  })

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <p className="text-lg">Fetching real jobs from across Pakistan...</p>
            <div className="mt-4">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 border-primary"></div>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  if (error) {
    return (
      <div className="min-h-screen bg-background">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center py-12">
            <p className="text-red-500 text-lg">Error: {error}</p>
            <p className="mt-4">Please try again later.</p>
          </div>
        </div>
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Find Your Perfect Job</h1>
          <p className="text-muted-foreground">Discover {jobs.length} job opportunities across Pakistan</p>
        </div>

        {/* Search and Filters */}
        <div className="mb-8">
          <div className="flex flex-col lg:flex-row gap-4 mb-4">
            {/* Search Bar */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-5 w-5" />
              <Input
                placeholder="Search jobs, companies, or keywords..."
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
                  <Label className="text-sm font-medium mb-3 block">Job Type</Label>
                  <div className="space-y-2">
                    {jobTypes.map((type) => (
                      <div key={type} className="flex items-center space-x-2">
                        <Checkbox id={type} />
                        <Label htmlFor={type} className="text-sm">
                          {type}
                        </Label>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-sm font-medium mb-3 block">Category</Label>
                  <div className="space-y-2">
                    {categories.slice(0, 5).map((category) => (
                      <div key={category} className="flex items-center space-x-2">
                        <Checkbox id={category} />
                        <Label htmlFor={category} className="text-sm">
                          {category}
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
                      <SelectItem value="0-30000">Rs 0 - 30,000</SelectItem>
                      <SelectItem value="30000-60000">Rs 30,000 - 60,000</SelectItem>
                      <SelectItem value="60000-100000">Rs 60,000 - 100,000</SelectItem>
                      <SelectItem value="100000-150000">Rs 100,000 - 150,000</SelectItem>
                      <SelectItem value="150000+">Rs 150,000+</SelectItem>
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
              Showing {filteredJobs.length} of {jobs.length} jobs
            </p>
          </div>
          <Select defaultValue="newest">
            <SelectTrigger className="w-48">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest First</SelectItem>
              <SelectItem value="oldest">Oldest First</SelectItem>
              <SelectItem value="salary-high">Salary: High to Low</SelectItem>
              <SelectItem value="salary-low">Salary: Low to High</SelectItem>
              <SelectItem value="deadline">Deadline Soon</SelectItem>
            </SelectContent>
          </Select>
        </div>

        {/* Job Listings */}
        <div className="space-y-6">
          {filteredJobs.map((job) => (
            <Card key={`${job.sourceJobId}-${job.title}`} className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <div className="flex gap-2">
                    <Badge variant={job.type === "Government" ? "default" : "secondary"}>{job.type}</Badge>
                    <Badge variant="outline">{job.category}</Badge>
                  </div>
                  <div className="text-right">
                    <div className="text-sm text-muted-foreground">{job.posted}</div>
                    <div className="text-sm text-destructive font-medium">{job.deadline}</div>
                  </div>
                </div>
                <CardTitle className="text-xl hover:text-primary cursor-pointer">
                  <Link href={job.sourceUrl} target="_blank" rel="noopener noreferrer">
                    {job.title}
                  </Link>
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
                    {job.deadline}
                  </div>
                </div>

                <p className="text-muted-foreground mb-4 line-clamp-2">{job.description}</p>

                <div className="flex flex-wrap gap-2 mb-4">
                  {job.requirements.slice(0, 3).map((req, index) => (
                    <Badge key={index} variant="outline" className="text-xs">
                      {req}
                    </Badge>
                  ))}
                </div>

                <div className="flex justify-between items-center">
                  <Button variant="outline" asChild>
                    <Link href={job.sourceUrl} target="_blank" rel="noopener noreferrer">
                      View Details
                    </Link>
                  </Button>
                  <Button asChild>
                    <Link href={job.sourceUrl} target="_blank" rel="noopener noreferrer">
                      Apply Now
                    </Link>
                  </Button>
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

      {/* Footer */}
      <Footer />
    </div>
  )
}
