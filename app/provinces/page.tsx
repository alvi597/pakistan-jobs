import { MapPin, TrendingUp, Users } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function ProvincesPage() {
  const provinces = [
    {
      slug: "punjab",
      name: "Punjab",
      capital: "Lahore",
      population: "110 million",
      totalJobs: "2,450",
      governmentJobs: "1,200",
      privateJobs: "1,250",
      growth: "+12%",
      description: "Pakistan's most populous province and economic hub with diverse opportunities.",
      keyIndustries: ["Textiles", "Agriculture", "Manufacturing", "IT Services"],
      image: "/punjab-landscape.png",
    },
    {
      slug: "sindh",
      name: "Sindh",
      capital: "Karachi",
      population: "48 million",
      totalJobs: "1,890",
      governmentJobs: "800",
      privateJobs: "1,090",
      growth: "+8%",
      description: "Commercial and financial center with major port and industrial base.",
      keyIndustries: ["Banking", "Shipping", "Textiles", "Pharmaceuticals"],
      image: "/karachi-cityscape.png",
    },
    {
      slug: "kpk",
      name: "Khyber Pakhtunkhwa",
      capital: "Peshawar",
      population: "35 million",
      totalJobs: "1,230",
      governmentJobs: "650",
      privateJobs: "580",
      growth: "+15%",
      description: "Growing opportunities in government services, mining, and hydropower.",
      keyIndustries: ["Government", "Mining", "Hydropower", "Tourism"],
      image: "/kpk-mountains.png",
    },
    {
      slug: "balochistan",
      name: "Balochistan",
      capital: "Quetta",
      population: "12 million",
      totalJobs: "890",
      governmentJobs: "500",
      privateJobs: "390",
      growth: "+20%",
      description: "Largest province with opportunities in mining and natural resources.",
      keyIndustries: ["Mining", "Natural Gas", "Government", "Port Operations"],
      image: "/balochistan-desert.png",
    },
    {
      slug: "islamabad",
      name: "Islamabad",
      capital: "Islamabad",
      population: "2 million",
      totalJobs: "1,560",
      governmentJobs: "900",
      privateJobs: "660",
      growth: "+10%",
      description: "Capital city with premium federal government and corporate opportunities.",
      keyIndustries: ["Federal Government", "IT Services", "Banking", "International Orgs"],
      image: "/islamabad-modern-buildings.png",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Jobs by Province</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Explore job opportunities across all provinces of Pakistan. Find government and private sector positions in
            your preferred location.
          </p>
        </div>

        {/* Province Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {provinces.map((province) => (
            <Card key={province.slug} className="overflow-hidden hover:shadow-xl transition-all duration-300 group">
              <div className="relative">
                <img
                  src={province.image || "/placeholder.svg"}
                  alt={`${province.name} landscape`}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-green-500 text-white">
                    <TrendingUp className="h-3 w-3 mr-1" />
                    {province.growth}
                  </Badge>
                </div>
              </div>

              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <CardTitle className="text-2xl">{province.name}</CardTitle>
                    <CardDescription className="text-base">
                      Capital: {province.capital} • Population: {province.population}
                    </CardDescription>
                  </div>
                  <MapPin className="h-6 w-6 text-primary" />
                </div>
                <p className="text-muted-foreground">{province.description}</p>
              </CardHeader>

              <CardContent>
                {/* Job Stats */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{province.totalJobs}</div>
                    <div className="text-xs text-muted-foreground">Total Jobs</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-500">{province.governmentJobs}</div>
                    <div className="text-xs text-muted-foreground">Government</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-500">{province.privateJobs}</div>
                    <div className="text-xs text-muted-foreground">Private</div>
                  </div>
                </div>

                {/* Key Industries */}
                <div className="mb-6">
                  <h4 className="text-sm font-medium text-foreground mb-2">Key Industries</h4>
                  <div className="flex flex-wrap gap-2">
                    {province.keyIndustries.map((industry) => (
                      <Badge key={industry} variant="outline" className="text-xs">
                        {industry}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button asChild className="flex-1">
                    <Link href={`/province/${province.slug}`}>View All Jobs</Link>
                  </Button>
                  <Button variant="outline" asChild>
                    <Link href={`/jobs?location=${province.name}`}>
                      <Users className="h-4 w-4 mr-2" />
                      Browse
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Additional Territories */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-foreground mb-6 text-center">Other Territories</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Gilgit-Baltistan
                </CardTitle>
                <CardDescription>Northern region with opportunities in tourism and government services</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="text-center">
                    <div className="text-lg font-bold text-primary">245</div>
                    <div className="text-xs text-muted-foreground">Total Jobs</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-blue-500">180</div>
                    <div className="text-xs text-muted-foreground">Government</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-500">65</div>
                    <div className="text-xs text-muted-foreground">Private</div>
                  </div>
                </div>
                <Button variant="outline" className="w-full bg-transparent">
                  View Jobs
                </Button>
              </CardContent>
            </Card>

            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="h-5 w-5 text-primary" />
                  Azad Jammu & Kashmir
                </CardTitle>
                <CardDescription>Self-governing territory with diverse job opportunities</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex justify-between items-center mb-4">
                  <div className="text-center">
                    <div className="text-lg font-bold text-primary">320</div>
                    <div className="text-xs text-muted-foreground">Total Jobs</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-blue-500">200</div>
                    <div className="text-xs text-muted-foreground">Government</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-500">120</div>
                    <div className="text-xs text-muted-foreground">Private</div>
                  </div>
                </div>
                <Button variant="outline" className="w-full bg-transparent">
                  View Jobs
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <Card className="max-w-2xl mx-auto">
            <CardContent className="p-8">
              <h3 className="text-2xl font-bold text-foreground mb-4">Can't Find Your Preferred Location?</h3>
              <p className="text-muted-foreground mb-6">
                Browse all available jobs across Pakistan or set up job alerts for your preferred locations.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button size="lg" asChild>
                  <Link href="/jobs">Browse All Jobs</Link>
                </Button>
                <Button variant="outline" size="lg">
                  Set Job Alert
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export const metadata = {
  title: "Jobs by Province - Find Opportunities Across Pakistan",
  description:
    "Explore job opportunities in all provinces of Pakistan including Punjab, Sindh, KPK, Balochistan, and Islamabad. Find government and private sector positions in your preferred location.",
}
