import { Building2, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Instagram } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import Link from "next/link"

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground">
      {/* Newsletter Section */}
      <div className="border-b border-secondary-foreground/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Stay Updated with Latest Jobs</h3>
            <p className="text-secondary-foreground/80 mb-6">
              Get notified about new job opportunities that match your skills and preferences.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <Input placeholder="Enter your email address" className="flex-1 bg-background text-foreground" />
              <Button className="bg-primary hover:bg-primary/90">Subscribe</Button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <Building2 className="h-6 w-6" />
              <span className="text-lg font-bold">Pakistan Jobs</span>
            </div>
            <p className="text-sm text-secondary-foreground/80 mb-6">
              Pakistan's leading job portal connecting talented professionals with top employers across all provinces.
              Find your dream career today.
            </p>
            <div className="flex space-x-4">
              <Button variant="ghost" size="sm" className="p-2 hover:bg-secondary-foreground/10">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2 hover:bg-secondary-foreground/10">
                <Twitter className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2 hover:bg-secondary-foreground/10">
                <Linkedin className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm" className="p-2 hover:bg-secondary-foreground/10">
                <Instagram className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Job Seekers */}
          <div>
            <h3 className="font-semibold mb-4">Job Seekers</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/jobs" className="hover:text-white transition-colors">
                  Browse All Jobs
                </Link>
              </li>
              <li>
                <Link href="/government" className="hover:text-white transition-colors">
                  Government Jobs
                </Link>
              </li>
              <li>
                <Link href="/private" className="hover:text-white transition-colors">
                  Private Jobs
                </Link>
              </li>
              <li>
                <Link href="/career-advice" className="hover:text-white transition-colors">
                  Career Advice
                </Link>
              </li>
              <li>
                <Link href="/resume-builder" className="hover:text-white transition-colors">
                  Resume Builder
                </Link>
              </li>
              <li>
                <Link href="/job-alerts" className="hover:text-white transition-colors">
                  Job Alerts
                </Link>
              </li>
            </ul>
          </div>

          {/* Employers */}
          <div>
            <h3 className="font-semibold mb-4">Employers</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/post-job" className="hover:text-white transition-colors">
                  Post a Job
                </Link>
              </li>
              <li>
                <Link href="/pricing" className="hover:text-white transition-colors">
                  Pricing Plans
                </Link>
              </li>
              <li>
                <Link href="/employer-resources" className="hover:text-white transition-colors">
                  Employer Resources
                </Link>
              </li>
              <li>
                <Link href="/talent-search" className="hover:text-white transition-colors">
                  Talent Search
                </Link>
              </li>
              <li>
                <Link href="/company-profiles" className="hover:text-white transition-colors">
                  Company Profiles
                </Link>
              </li>
            </ul>
          </div>

          {/* Provinces & Contact */}
          <div>
            <h3 className="font-semibold mb-4">Provinces</h3>
            <ul className="space-y-2 text-sm mb-6">
              <li>
                <Link href="/province/punjab" className="hover:text-white transition-colors">
                  Punjab Jobs
                </Link>
              </li>
              <li>
                <Link href="/province/sindh" className="hover:text-white transition-colors">
                  Sindh Jobs
                </Link>
              </li>
              <li>
                <Link href="/province/kpk" className="hover:text-white transition-colors">
                  KPK Jobs
                </Link>
              </li>
              <li>
                <Link href="/province/balochistan" className="hover:text-white transition-colors">
                  Balochistan Jobs
                </Link>
              </li>
              <li>
                <Link href="/province/islamabad" className="hover:text-white transition-colors">
                  Islamabad Jobs
                </Link>
              </li>
            </ul>

            <h4 className="font-semibold mb-3">Contact Info</h4>
            <div className="space-y-2 text-sm text-secondary-foreground/80">
              <div className="flex items-center space-x-2">
                <Mail className="h-4 w-4" />
                <span>hasainalvi@gmail.com</span>
              </div>
              <div className="flex items-center space-x-2">
                <Phone className="h-4 w-4" />
                <span>+923492104868</span>
              </div>
              <div className="flex items-center space-x-2">
                <MapPin className="h-4 w-4" />
                <span>Karachi, Pakistan</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <Separator className="bg-secondary-foreground/20" />

      {/* Bottom Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <div className="text-sm text-secondary-foreground/80">
            <p>&copy; 2024 Pakistan Jobs Portal. All rights reserved.</p>
          </div>
          <div className="flex space-x-6 text-sm">
            <Link href="/privacy-policy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-white transition-colors">
              Terms of Service
            </Link>
            <Link href="/cookie-policy" className="hover:text-white transition-colors">
              Cookie Policy
            </Link>
            <Link href="/contact" className="hover:text-white transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
