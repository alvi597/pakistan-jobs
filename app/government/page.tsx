import GovernmentJobsClientPage from "./GovernmentJobsClientPage"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export const metadata = {
  title: "Government Jobs in Pakistan - Federal, Provincial & Local Positions",
  description:
    "Find the latest government job opportunities across Pakistan. Browse federal, provincial, and local government positions with job security, benefits, and career growth.",
}

export default function GovernmentJobsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Existing code */}
      <GovernmentJobsClientPage />

      <Footer />
    </div>
  )
}
