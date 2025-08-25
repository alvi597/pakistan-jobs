import { MapPin, Clock, DollarSign, Users, Share2, Bookmark } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

// Mock job detail data
const jobDetail = {
  id: 1,
  title: "Assistant Commissioner",
  company: "Government of Punjab",
  location: "Lahore, Punjab",
  type: "Government",
  category: "Administration",
  salary: "Grade 17 (Rs 42,000 - 67,000)",
  posted: "2 days ago",
  deadline: "15 days left",
  applicationDeadline: "March 15, 2024",
  vacancies: "50 positions",
  description: `The Government of Punjab is seeking qualified and dedicated individuals for the position of Assistant Commissioner. This is an excellent opportunity for those looking to serve the public and contribute to the development of Punjab province.

The Assistant Commissioner will be responsible for maintaining law and order, implementing government policies, and ensuring efficient administration at the district level. The role requires strong leadership skills, integrity, and commitment to public service.`,

  responsibilities: [
    "Maintain law and order in assigned areas",
    "Implement government policies and programs",
    "Supervise revenue collection and land records",
    "Coordinate with various government departments",
    "Handle public grievances and complaints",
    "Ensure proper implementation of development schemes",
    "Conduct regular field visits and inspections",
    "Prepare administrative reports and documentation",
  ],

  requirements: [
    "Bachelor's degree from a recognized university",
    "CSS or PMS qualification preferred",
    "Minimum 2 years of administrative experience",
    "Strong communication skills in Urdu and English",
    "Computer literacy and MS Office proficiency",
    "Age limit: 22-30 years",
    "Pakistani nationality required",
    "Clean criminal record",
  ],

  benefits: [
    "Government Grade 17 salary structure",
    "Medical allowance and health insurance",
    "House rent allowance",
    "Transport allowance",
    "Annual increments",
    "Pension and provident fund",
    "Official residence (where applicable)",
    "Career advancement opportunities",
  ],

  applicationProcess: [
    "Submit online application through official portal",
    "Attach required documents (CV, certificates, CNIC)",
    "Pay application fee of Rs 500",
    "Written test will be conducted for shortlisted candidates",
    "Interview for successful candidates",
    "Final selection based on merit",
  ],
}

export default function JobDetailPage() {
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
            <Link href="/jobs" className="hover:text-foreground">
              Jobs
            </Link>
            <span className="mx-2">/</span>
            <span className="text-foreground">{jobDetail.title}</span>
          </nav>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Header */}
            <Card>
              <CardHeader>
                <div className="flex justify-between items-start mb-4">
                  <div className="flex gap-2">
                    <Badge variant={jobDetail.type === "Government" ? "default" : "secondary"}>{jobDetail.type}</Badge>
                    <Badge variant="outline">{jobDetail.category}</Badge>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Share2 className="h-4 w-4 mr-2" />
                      Share
                    </Button>
                    <Button variant="outline" size="sm">
                      <Bookmark className="h-4 w-4 mr-2" />
                      Save
                    </Button>
                  </div>
                </div>

                <CardTitle className="text-2xl mb-2">{jobDetail.title}</CardTitle>
                <CardDescription className="text-lg">{jobDetail.company}</CardDescription>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div className="flex items-center text-muted-foreground">
                    <MapPin className="h-5 w-5 mr-2" />
                    {jobDetail.location}
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <DollarSign className="h-5 w-5 mr-2" />
                    {jobDetail.salary}
                  </div>
                  <div className="flex items-center text-muted-foreground">
                    <Users className="h-5 w-5 mr-2" />
                    {jobDetail.vacancies}
                  </div>
                  <div className="flex items-center text-destructive font-medium">
                    <Clock className="h-5 w-5 mr-2" />
                    {jobDetail.deadline}
                  </div>
                </div>
              </CardHeader>
            </Card>

            {/* Job Description */}
            <Card>
              <CardHeader>
                <CardTitle>Job Description</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="prose prose-sm max-w-none">
                  {jobDetail.description.split("\n\n").map((paragraph, index) => (
                    <p key={index} className="mb-4 text-muted-foreground leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Responsibilities */}
            <Card>
              <CardHeader>
                <CardTitle>Key Responsibilities</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {jobDetail.responsibilities.map((responsibility, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-muted-foreground">{responsibility}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Requirements */}
            <Card>
              <CardHeader>
                <CardTitle>Requirements</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {jobDetail.requirements.map((requirement, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-muted-foreground">{requirement}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Benefits */}
            <Card>
              <CardHeader>
                <CardTitle>Benefits & Perks</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {jobDetail.benefits.map((benefit, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-green-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      <span className="text-muted-foreground">{benefit}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            {/* Application Process */}
            <Card>
              <CardHeader>
                <CardTitle>Application Process</CardTitle>
              </CardHeader>
              <CardContent>
                <ol className="space-y-3">
                  {jobDetail.applicationProcess.map((step, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-6 h-6 bg-primary text-primary-foreground rounded-full text-sm flex items-center justify-center mr-3 flex-shrink-0">
                        {index + 1}
                      </span>
                      <span className="text-muted-foreground">{step}</span>
                    </li>
                  ))}
                </ol>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Apply Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-center">Apply for this Job</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-destructive mb-1">{jobDetail.deadline}</div>
                  <div className="text-sm text-muted-foreground">Application Deadline</div>
                </div>

                <Separator />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Posted:</span>
                    <span>{jobDetail.posted}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Deadline:</span>
                    <span>{jobDetail.applicationDeadline}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Vacancies:</span>
                    <span>{jobDetail.vacancies}</span>
                  </div>
                </div>

                <Separator />

                <Button className="w-full" size="lg">
                  Apply Now
                </Button>

                <Button variant="outline" className="w-full bg-transparent">
                  Save Job
                </Button>
              </CardContent>
            </Card>

            {/* Company Info */}
            <Card>
              <CardHeader>
                <CardTitle>About {jobDetail.company}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  The Government of Punjab is committed to providing efficient public services and maintaining good
                  governance across the province. Join our team of dedicated civil servants.
                </p>
                <Button variant="outline" className="w-full bg-transparent">
                  View All Jobs from this Employer
                </Button>
              </CardContent>
            </Card>

            {/* Similar Jobs */}
            <Card>
              <CardHeader>
                <CardTitle>Similar Jobs</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {[
                  { title: "Deputy Commissioner", company: "Government of Punjab", location: "Faisalabad" },
                  { title: "District Officer", company: "Government of Punjab", location: "Multan" },
                  { title: "Administrative Officer", company: "Government of Sindh", location: "Karachi" },
                ].map((job, index) => (
                  <div key={index} className="border-b pb-3 last:border-b-0">
                    <h4 className="font-medium text-sm hover:text-primary cursor-pointer">{job.title}</h4>
                    <p className="text-xs text-muted-foreground">{job.company}</p>
                    <p className="text-xs text-muted-foreground">{job.location}</p>
                  </div>
                ))}
                <Button variant="outline" className="w-full bg-transparent" size="sm">
                  View More Similar Jobs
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
