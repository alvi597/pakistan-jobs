// Scraper manager to coordinate multiple scrapers
import type { BaseScraper, ScrapingStats } from "./base-scraper"

export interface ScraperManagerConfig {
  concurrentScrapers?: number
  delayBetweenScrapers?: number
  enabledScrapers?: string[]
}

export class ScraperManager {
  private scrapers: Map<string, BaseScraper> = new Map()
  private config: ScraperManagerConfig

  constructor(config: ScraperManagerConfig = {}) {
    this.config = {
      concurrentScrapers: 2,
      delayBetweenScrapers: 5000,
      enabledScrapers: [],
      ...config,
    }
  }

  // Register a scraper
  registerScraper(name: string, scraper: BaseScraper): void {
    this.scrapers.set(name, scraper)
    console.log(`[v0] Registered scraper: ${name}`)
  }

  // Run all enabled scrapers
  async runAll(): Promise<Map<string, ScrapingStats>> {
    const results = new Map<string, ScrapingStats>()
    const enabledScrapers = this.config.enabledScrapers?.length
      ? Array.from(this.scrapers.entries()).filter(([name]) => this.config.enabledScrapers!.includes(name))
      : Array.from(this.scrapers.entries())

    console.log(`[v0] Starting ${enabledScrapers.length} scrapers`)

    if (this.config.concurrentScrapers === 1) {
      // Run scrapers sequentially
      for (const [name, scraper] of enabledScrapers) {
        console.log(`[v0] Running scraper: ${name}`)
        try {
          const stats = await scraper.scrape()
          results.set(name, stats)
          console.log(`[v0] Completed scraper: ${name}`)
        } catch (error) {
          console.error(`[v0] Scraper ${name} failed:`, error)
          results.set(name, {
            jobsFound: 0,
            jobsAdded: 0,
            jobsUpdated: 0,
            errorsCount: 1,
            startTime: new Date(),
            endTime: new Date(),
          })
        }

        // Delay between scrapers
        if (this.config.delayBetweenScrapers) {
          await this.delay(this.config.delayBetweenScrapers)
        }
      }
    } else {
      // Run scrapers concurrently in batches
      const batches = this.chunkArray(enabledScrapers, this.config.concurrentScrapers!)

      for (const batch of batches) {
        const promises = batch.map(async ([name, scraper]) => {
          try {
            console.log(`[v0] Running scraper: ${name}`)
            const stats = await scraper.scrape()
            console.log(`[v0] Completed scraper: ${name}`)
            return [name, stats] as [string, ScrapingStats]
          } catch (error) {
            console.error(`[v0] Scraper ${name} failed:`, error)
            return [
              name,
              {
                jobsFound: 0,
                jobsAdded: 0,
                jobsUpdated: 0,
                errorsCount: 1,
                startTime: new Date(),
                endTime: new Date(),
              },
            ] as [string, ScrapingStats]
          }
        })

        const batchResults = await Promise.all(promises)
        batchResults.forEach(([name, stats]) => results.set(name, stats))

        // Delay between batches
        if (this.config.delayBetweenScrapers) {
          await this.delay(this.config.delayBetweenScrapers)
        }
      }
    }

    return results
  }

  // Run a specific scraper
  async runScraper(name: string): Promise<ScrapingStats | null> {
    const scraper = this.scrapers.get(name)
    if (!scraper) {
      console.error(`[v0] Scraper not found: ${name}`)
      return null
    }

    console.log(`[v0] Running single scraper: ${name}`)
    try {
      const stats = await scraper.scrape()
      console.log(`[v0] Completed scraper: ${name}`)
      return stats
    } catch (error) {
      console.error(`[v0] Scraper ${name} failed:`, error)
      return {
        jobsFound: 0,
        jobsAdded: 0,
        jobsUpdated: 0,
        errorsCount: 1,
        startTime: new Date(),
        endTime: new Date(),
      }
    }
  }

  // Get summary of all scraping results
  getSummary(results: Map<string, ScrapingStats>): {
    totalJobsFound: number
    totalJobsAdded: number
    totalJobsUpdated: number
    totalErrors: number
    scraperCount: number
    successfulScrapers: number
  } {
    let totalJobsFound = 0
    let totalJobsAdded = 0
    let totalJobsUpdated = 0
    let totalErrors = 0
    let successfulScrapers = 0

    for (const [name, stats] of results) {
      totalJobsFound += stats.jobsFound
      totalJobsAdded += stats.jobsAdded
      totalJobsUpdated += stats.jobsUpdated
      totalErrors += stats.errorsCount

      if (stats.errorsCount === 0 && stats.jobsFound > 0) {
        successfulScrapers++
      }
    }

    return {
      totalJobsFound,
      totalJobsAdded,
      totalJobsUpdated,
      totalErrors,
      scraperCount: results.size,
      successfulScrapers,
    }
  }

  // Helper methods
  private delay(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms))
  }

  private chunkArray<T>(array: T[], chunkSize: number): T[][] {
    const chunks: T[][] = []
    for (let i = 0; i < array.length; i += chunkSize) {
      chunks.push(array.slice(i, i + chunkSize))
    }
    return chunks
  }
}
