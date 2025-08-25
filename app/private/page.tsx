import PrivateJobsClientPage from "./PrivateJobsClientPage"
import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"

export default function PrivateJobsPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      {/* Existing code */}
      <PrivateJobsClientPage />

      <Footer />
    </div>
  )
}

export const metadata = {
  title: "Private Sector Jobs in Pakistan - Corporate & Company Positions",
  description:
    "Discover private sector job opportunities across Pakistan. Browse corporate positions with competitive salaries, career growth, and modern work environments.",
}
