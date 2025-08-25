// Base scraper class that all job site scrapers will extend
import { JobDatabase, type Job } from "./database"

export interface ScraperConfig {
  name: string
  baseUrl: string
  maxPages?: number
  delayBetweenRequests?: number
  userAgent?: string
  timeout?: number
}

export interface ScrapingStats {
  jobsFound: number
  jobsAdded: number
  jobsUpdated: number
  errorsCount: number
  startTime: Date
  endTime?: Date
}

export abstract class BaseScraper {
  protected config: ScraperConfig
  protected stats: ScrapingStats
  protected sessionId: number | null = null

  constructor(config: ScraperConfig) {
    this.config = {
      maxPages: 10,
      delayBetweenRequests: 2000,
      userAgent:
        "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36",
      timeout: 30000,
      ...config,
    }

    this.stats = {
      jobsFound: 0,
      jobsAdded: 0,
      jobsUpdated: 0,
      errorsCount: 0,
      startTime: new Date(),
    }
  }

  // Abstract methods that each scraper must implement
  abstract scrapeJobListings(maxPages?: number): Promise<Job[]>
  abstract scrapeJobDetails(jobUrl: string): Promise<Partial<Job>>

  // Main scraping method
  async scrape(): Promise<ScrapingStats> {
    console.log(`[v0] Starting scrape for ${this.config.name}`)

    try {
      // Start scraping session
      this.sessionId = await JobDatabase.startScrapingSession(this.config.name)

      // Scrape job listings
      const jobs = await this.scrapeJobListings(this.config.maxPages)
      this.stats.jobsFound = jobs.length

      console.log(`[v0] Found ${jobs.length} jobs from ${this.config.name}`)

      // Save jobs to database
      for (const job of jobs) {
        try {
          const result = await JobDatabase.saveJob(job, this.config.name)
          if (result.isNew) {
            this.stats.jobsAdded++
          } else {
            this.stats.jobsUpdated++
          }
        } catch (error) {
          console.error(`[v0] Error saving job: ${error}`)
          await this.logError("database", `Failed to save job: ${error}`, job.sourceUrl)
          this.stats.errorsCount++
        }
      }

      // Update source last scraped time
      await JobDatabase.updateSourceLastScraped(this.config.name)

      // Complete session
      this.stats.endTime = new Date()
      await JobDatabase.completeScrapingSession(this.sessionId, {
        jobsFound: this.stats.jobsFound,
        jobsAdded: this.stats.jobsAdded,
        jobsUpdated: this.stats.jobsUpdated,
        errorsCount: this.stats.errorsCount,
        notes: `Completed successfully in ${this.stats.endTime.getTime() - this.stats.startTime.getTime()}ms`,
      })

      console.log(
        `[v0] Completed scrape for ${this.config.name}: ${this.stats.jobsAdded} new, ${this.stats.jobsUpdated} updated`,
      )
    } catch (error) {
      console.error(`[v0] Scraping failed for ${this.config.name}:`, error)
      await this.logError("scraper", `Scraping failed: ${error}`)
      this.stats.errorsCount++

      if (this.sessionId) {
        await JobDatabase.completeScrapingSession(this.sessionId, {
          jobsFound: this.stats.jobsFound,
          jobsAdded: this.stats.jobsAdded,
          jobsUpdated: this.stats.jobsUpdated,
          errorsCount: this.stats.errorsCount,
          notes: `Failed: ${error}`,
        })
      }
    }

    return this.stats
  }

  // Helper method to log errors
  protected async logError(errorType: string, message: string, url?: string, stackTrace?: string): Promise<void> {
    if (this.sessionId) {
      await JobDatabase.logError(this.sessionId, this.config.name, errorType, message, url, stackTrace)
    }
  }

  // Helper method to delay between requests
  protected async delay(ms?: number): Promise<void> {
    const delayTime = ms || this.config.delayBetweenRequests || 2000
    return new Promise((resolve) => setTimeout(resolve, delayTime))
  }

  // Helper method to make HTTP requests with error handling
  protected async fetchWithRetry(url: string, options: RequestInit = {}, maxRetries = 3): Promise<Response> {
    const requestOptions: RequestInit = {
      headers: {
        "User-Agent": this.config.userAgent!,
        Accept: "text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8",
        "Accept-Language": "en-US,en;q=0.5",
        "Accept-Encoding": "gzip, deflate",
        Connection: "keep-alive",
        ...options.headers,
      },
      ...options,
    }

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        const response = await fetch(url, requestOptions)

        if (!response.ok) {
          throw new Error(`HTTP ${response.status}: ${response.statusText}`)
        }

        return response
      } catch (error) {
        console.log(`[v0] Attempt ${attempt} failed for ${url}: ${error}`)

        if (attempt === maxRetries) {
          throw error
        }

        // Exponential backoff
        await this.delay(1000 * Math.pow(2, attempt))
      }
    }

    throw new Error("Max retries exceeded")
  }

  // Helper method to clean and normalize text
  protected cleanText(text: string): string {
    return text.replace(/\s+/g, " ").replace(/\n+/g, " ").trim()
  }

  // Helper method to extract salary information
  protected extractSalary(text: string): {
    min?: number
    max?: number
    currency?: string
    period?: string
  } {
    const salaryRegex =
      /(?:PKR|Rs\.?)\s*(\d{1,3}(?:,\d{3})*(?:\.\d{2})?)\s*(?:-|to)\s*(?:PKR|Rs\.?)?\s*(\d{1,3}(?:,\d{3})*(?:\.\d{2})?)/i
    const singleSalaryRegex = /(?:PKR|Rs\.?)\s*(\d{1,3}(?:,\d{3})*(?:\.\d{2})?)/i

    const rangeMatch = text.match(salaryRegex)
    if (rangeMatch) {
      return {
        min: Number.parseInt(rangeMatch[1].replace(/,/g, "")),
        max: Number.parseInt(rangeMatch[2].replace(/,/g, "")),
        currency: "PKR",
        period: text.toLowerCase().includes("month") ? "monthly" : "yearly",
      }
    }

    const singleMatch = text.match(singleSalaryRegex)
    if (singleMatch) {
      const amount = Number.parseInt(singleMatch[1].replace(/,/g, ""))
      return {
        min: amount,
        max: amount,
        currency: "PKR",
        period: text.toLowerCase().includes("month") ? "monthly" : "yearly",
      }
    }

    return {}
  }

  // Helper method to categorize jobs
  protected categorizeJob(title: string, description: string): string {
    const titleLower = title.toLowerCase()
    const descLower = description.toLowerCase()
    const combined = `${titleLower} ${descLower}`

    if (
      combined.includes("software") ||
      combined.includes("developer") ||
      combined.includes("programmer") ||
      combined.includes("it ")
    ) {
      return "information-technology"
    }
    if (combined.includes("engineer") && !combined.includes("software")) {
      return "engineering"
    }
    if (combined.includes("doctor") || combined.includes("nurse") || combined.includes("medical")) {
      return "healthcare"
    }
    if (combined.includes("teacher") || combined.includes("professor") || combined.includes("education")) {
      return "education"
    }
    if (combined.includes("bank") || combined.includes("finance") || combined.includes("accounting")) {
      return "finance-banking"
    }
    if (combined.includes("marketing") || combined.includes("sales") || combined.includes("business development")) {
      return "marketing-sales"
    }
    if (combined.includes("hr ") || combined.includes("human resource")) {
      return "human-resources"
    }
    if (combined.includes("government") || combined.includes("civil service") || combined.includes("public sector")) {
      return "government-jobs"
    }
    if (combined.includes("customer service") || combined.includes("call center")) {
      return "customer-service"
    }
    if (combined.includes("manufacturing") || combined.includes("production") || combined.includes("factory")) {
      return "manufacturing"
    }

    return "information-technology" // Default category
  }
}
