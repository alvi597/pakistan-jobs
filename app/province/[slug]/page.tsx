import { MapPin, Building2, TrendingUp, Users, Briefcase, Clock } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

// Province data
const provinceData = {
  punjab: {
    name: "Punjab",
    capital: "Lahore",
    population: "110 million",
    totalJobs: "2,450",
    governmentJobs: "1,200",
    privateJobs: "1,250",
    description:
      "Punjab is Pakistan's most populous province and economic hub, offering diverse job opportunities across agriculture, manufacturing, services, and government sectors.",
    majorCities: ["Lahore", "Faisalabad", "Rawalpindi", "Multan", "Gujranwala", "Sialkot"],
    keyIndustries: ["Textiles", "Agriculture", "Manufacturing", "IT Services", "Banking"],
    topEmployers: ["Government of Punjab", "Systems Limited", "Packages Limited", "Nishat Group", "MCB Bank"],
  },
  sindh: {
    name: "Sindh",
    capital: "Karachi",
    population: "48 million",
    totalJobs: "1,890",
    governmentJobs: "800",
    privateJobs: "1,090",
    description:
      "Sindh is Pakistan's commercial and financial center, home to the country's largest port and major industrial base with opportunities in finance, trade, and manufacturing.",
    majorCities: ["Karachi", "Hyderabad", "Sukkur", "Larkana", "Mirpurkhas"],
    keyIndustries: ["Banking & Finance", "Shipping & Logistics", "Textiles", "Pharmaceuticals", "Oil & Gas"],
    topEmployers: ["State Bank of Pakistan", "HBL", "Unilever Pakistan", "Engro Corporation", "K-Electric"],
  },
  kpk: {
    name: "Khyber Pakhtunkhwa",
    capital: "Peshawar",
    population: "35 million",
    totalJobs: "1,230",
    governmentJobs: "650",
    privateJobs: "580",
    description:
      "KPK offers opportunities in government services, mining, hydropower, and emerging sectors like tourism and information technology.",
    majorCities: ["Peshawar", "Mardan", "Abbottabad", "Kohat", "Bannu"],
    keyIndustries: ["Government Services", "Mining", "Hydropower", "Agriculture", "Tourism"],
    topEmployers: ["Government of KPK", "WAPDA", "Sarhad University", "Frontier Corps", "PTCL"],
  },
  balochistan: {
    name: "Balochistan",
    capital: "Quetta",
    population: "12 million",
    totalJobs: "890",
    governmentJobs: "500",
    privateJobs: "390",
    description:
      "Balochistan, Pakistan's largest province by area, offers opportunities in mining, natural gas, government services, and emerging development projects.",
    majorCities: ["Quetta", "Gwadar", "Turbat", "Khuzdar", "Chaman"],
    keyIndustries: ["Mining", "Natural Gas", "Government Services", "Port Operations", "Agriculture"],
    topEmployers: ["Government of Balochistan", "OGDCL", "Gwadar Port Authority", "Sui Gas", "FC Balochistan"],
  },
  islamabad: {
    name: "Islamabad",
    capital: "Islamabad",
    population: "2 million",
    totalJobs: "1,560",
    governmentJobs: "900",
    privateJobs: "660",
    description:
      "Pakistan's capital city offers premium opportunities in federal government, diplomacy, IT services, and multinational corporations.",
    majorCities: ["Islamabad", "Rawalpindi"],
    keyIndustries: [
      "Federal Government",
      "IT Services",
      "Telecommunications",
      "Banking",
      "International Organizations",
    ],
    topEmployers: ["Government of Pakistan", "PTCL", "Telenor", "Jazz", "World Bank"],
  },
}

// Mock jobs data for each province
const getProvinceJobs = (province: string) => {
  const baseJobs = [
    {
      id: 1,
      title: "Assistant Commissioner",
      company: `Government of ${provinceData[province as keyof typeof provinceData]?.name}`,
      location: `${provinceData[province as keyof typeof provinceData]?.capital}, ${provinceData[province as keyof typeof provinceData]?.name}`,
      type: "Government",
      category: "Administration",
      salary: "Grade 17 (Rs 42,000 - 67,000)",
      posted: "2 days ago",
      deadline: "15 days left",
    },
    {
      id: 2,
      title: "Branch Manager",
      company: "HBL Bank",
      location: `${provinceData[province as keyof typeof provinceData]?.capital}, ${provinceData[province as keyof typeof provinceData]?.name}`,
      type: "Private",
      category: "Banking",
      salary: "Rs 150,000 - 200,000",
      posted: "1 day ago",
      deadline: "20 days left",
    },
    {
      id: 3,
      title: "Software Engineer",
      company: "Systems Limited",
      location: `${provinceData[province as keyof typeof provinceData]?.majorCities[0]}, ${provinceData[province as keyof typeof provinceData]?.name}`,
      type: "Private",
      category: "Technology",
      salary: "Rs 80,000 - 120,000",
      posted: "3 days ago",
      deadline: "25 days left",
    },
    {
      id: 4,
      title: "Medical Officer",
      company: `Government of ${provinceData[province as keyof typeof provinceData]?.name}`,
      location: `${provinceData[province as keyof typeof provinceData]?.majorCities[1] || provinceData[province as keyof typeof provinceData]?.capital}, ${provinceData[province as keyof typeof provinceData]?.name}`,
      type: "Government",
      category: "Healthcare",
      salary: "Grade 17 (Rs 42,000 - 67,000)",
      posted: "4 days ago",
      deadline: "12 days left",
    },
    {
      id: 5,
      title: "Marketing Manager",
      company: "Unilever Pakistan",
      location: `${provinceData[province as keyof typeof provinceData]?.capital}, ${provinceData[province as keyof typeof provinceData]?.name}`,
      type: "Private",
      category: "Marketing",
      salary: "Rs 100,000 - 150,000",
      posted: "5 days ago",
      deadline: "18 days left",
    },
  ]
  return baseJobs
}

interface ProvincePageProps {
  params: {
    slug: string
  }
}

export default function ProvincePage({ params }: ProvincePageProps) {
  const province = provinceData[params.slug as keyof typeof provinceData]

  if (!province) {
    notFound()
  }

  const jobs = getProvinceJobs(params.slug)

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <div className="mb-6">
          <nav className="text-sm text-muted-foreground">
            <Link href="/" className="hover:text-foreground">
              Home
            </Link>
            <span className="mx-2">/</span>
            <Link href="/provinces" className="hover:text-foreground">
              Provinces
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{province.name}</span>
          </nav>
        </div>

        {/* Province Header */}
        <div className="mb-8">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
              <MapPin className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">{province.name} Jobs</h1>
              <p className="text-muted-foreground">
                Capital: {province.capital} • Population: {province.population}
              </p>
            </div>
          </div>
          <p className="text-muted-foreground max-w-3xl">{province.description}</p>
        </div>

        {/* Province Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6 text-center">
              <Briefcase className="h-8 w-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{province.totalJobs}</div>
              <div className="text-sm text-muted-foreground">Total Jobs</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Building2 className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{province.governmentJobs}</div>
              <div className="text-sm text-muted-foreground">Government Jobs</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <Users className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{province.privateJobs}</div>
              <div className="text-sm text-muted-foreground">Private Jobs</div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-6 text-center">
              <TrendingUp className="h-8 w-8 text-orange-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">95%</div>
              <div className="text-sm text-muted-foreground">Success Rate</div>
            </CardContent>
          </Card>
        </div>

        {/* Search Section */}
        <Card className="mb-8">
          <CardContent className="p-6">
            <h2 className="text-xl font-semibold mb-4">Search Jobs in {province.name}</h2>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <Input placeholder={`Search jobs in ${province.name}...`} className="h-12" />
              </div>
              <Select>
                <SelectTrigger className="h-12 md:w-48">
                  <SelectValue placeholder="Job Category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="government">Government</SelectItem>
                  <SelectItem value="private">Private</SelectItem>
                  <SelectItem value="banking">Banking</SelectItem>
                  <SelectItem value="healthcare">Healthcare</SelectItem>
                  <SelectItem value="education">Education</SelectItem>
                </SelectContent>
              </Select>
              <Button size="lg" className="h-12 px-8">
                Search
              </Button>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Job Listings */}
          <div className="lg:col-span-2">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-foreground">Latest Jobs in {province.name}</h2>
              <Select defaultValue="newest">
                <SelectTrigger className="w-48">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="salary-high">Salary: High to Low</SelectItem>
                  <SelectItem value="deadline">Deadline Soon</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-6">
              {jobs.map((job) => (
                <Card key={job.id} className="hover:shadow-lg transition-all duration-300">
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
                      <Link href={`/jobs/${job.id}`}>{job.title}</Link>
                    </CardTitle>
                    <CardDescription className="text-base">{job.company}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center text-sm text-muted-foreground mb-4">
                      <MapPin className="h-4 w-4 mr-2" />
                      {job.location}
                    </div>
                    <div className="text-sm font-semibold text-foreground mb-4">{job.salary}</div>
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

            <div className="text-center mt-8">
              <Button variant="outline" size="lg">
                Load More Jobs
              </Button>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Major Cities */}
            <Card>
              <CardHeader>
                <CardTitle>Major Cities</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {province.majorCities.map((city) => (
                    <Link
                      key={city}
                      href={`/jobs?location=${city}`}
                      className="block p-2 rounded hover:bg-muted transition-colors"
                    >
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-medium">{city}</span>
                        <span className="text-xs text-muted-foreground">View Jobs</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Key Industries */}
            <Card>
              <CardHeader>
                <CardTitle>Key Industries</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {province.keyIndustries.map((industry) => (
                    <Badge
                      key={industry}
                      variant="outline"
                      className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                    >
                      {industry}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Top Employers */}
            <Card>
              <CardHeader>
                <CardTitle>Top Employers</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {province.topEmployers.map((employer) => (
                    <div
                      key={employer}
                      className="flex items-center space-x-3 p-2 rounded hover:bg-muted transition-colors cursor-pointer"
                    >
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <Building2 className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <div className="text-sm font-medium">{employer}</div>
                        <div className="text-xs text-muted-foreground">View Jobs</div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <Card>
              <CardHeader>
                <CardTitle>Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <Button variant="outline" className="w-full bg-transparent">
                  <Clock className="h-4 w-4 mr-2" />
                  Set Job Alert
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <Building2 className="h-4 w-4 mr-2" />
                  Browse Companies
                </Button>
                <Button variant="outline" className="w-full bg-transparent">
                  <Users className="h-4 w-4 mr-2" />
                  Career Resources
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      {/* Footer */}
      <Footer />
    </div>
  )
}

// Generate static params for all provinces
export function generateStaticParams() {
  return [{ slug: "punjab" }, { slug: "sindh" }, { slug: "kpk" }, { slug: "balochistan" }, { slug: "islamabad" }]
}

// Generate metadata for each province
export function generateMetadata({ params }: ProvincePageProps) {
  const province = provinceData[params.slug as keyof typeof provinceData]

  if (!province) {
    return {
      title: "Province Not Found",
    }
  }

  return {
    title: `${province.name} Jobs - Find Government & Private Jobs in ${province.name}`,
    description: `Discover job opportunities in ${province.name}, Pakistan. Browse ${province.totalJobs} government and private jobs in ${province.capital} and other major cities.`,
  }
}
