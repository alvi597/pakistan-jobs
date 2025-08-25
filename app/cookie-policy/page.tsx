import { Navigation } from "@/components/navigation"
import { Footer } from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"

export const metadata = {
  title: "Cookie Policy - Pakistan Jobs Portal",
  description: "Learn about how Pakistan Jobs Portal uses cookies to improve your experience.",
}

export default function CookiePolicyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />

      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-foreground mb-4">Cookie Policy</h1>
          <p className="text-muted-foreground">Last updated: December 2024</p>
        </div>

        <Card>
          <CardContent className="prose prose-gray max-w-none p-8">
            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">What Are Cookies</h2>
              <p className="mb-4">
                Cookies are small text files that are placed on your computer or mobile device when you visit our
                website. They help us provide you with a better experience by remembering your preferences and improving
                our services.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">How We Use Cookies</h2>
              <p className="mb-4">We use cookies for several purposes:</p>
              <ul className="list-disc pl-6 space-y-2">
                <li>
                  <strong>Essential Cookies:</strong> Required for the website to function properly
                </li>
                <li>
                  <strong>Performance Cookies:</strong> Help us understand how visitors interact with our website
                </li>
                <li>
                  <strong>Functionality Cookies:</strong> Remember your preferences and settings
                </li>
                <li>
                  <strong>Targeting Cookies:</strong> Used to deliver relevant job recommendations
                </li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Types of Cookies We Use</h2>

              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-2">Session Cookies</h3>
                <p className="mb-4">
                  These are temporary cookies that expire when you close your browser. They help us maintain your
                  session while you navigate through our website.
                </p>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-2">Persistent Cookies</h3>
                <p className="mb-4">
                  These cookies remain on your device for a set period or until you delete them. They help us remember
                  your preferences for future visits.
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Managing Cookies</h2>
              <p className="mb-4">
                You can control and manage cookies in various ways. Please note that removing or blocking cookies can
                impact your user experience and parts of our website may no longer be fully accessible.
              </p>
              <p className="mb-4">
                Most browsers automatically accept cookies, but you can modify your browser settings to decline cookies
                if you prefer.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Third-Party Cookies</h2>
              <p className="mb-4">
                We may use third-party services that place cookies on your device. These services help us analyze
                website traffic, provide social media features, and deliver targeted advertisements.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Updates to This Policy</h2>
              <p className="mb-4">
                We may update this Cookie Policy from time to time. We will notify you of any significant changes by
                posting the new policy on this page.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-semibold mb-4">Contact Us</h2>
              <p className="mb-4">If you have any questions about our use of cookies, please contact us:</p>
              <div className="bg-muted p-4 rounded-lg">
                <p>
                  <strong>Email:</strong> hasainalvi@gmail.com
                </p>
                <p>
                  <strong>Phone:</strong> +923492104868
                </p>
              </div>
            </section>
          </CardContent>
        </Card>
      </main>

      <Footer />
    </div>
  )
}
