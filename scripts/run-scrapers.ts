// Main script to run all job scrapers
import { ScraperManager } from "../lib/scraping/scraper-manager"
import { RozeeScraper } from "../lib/scraping/scrapers/rozee-scraper"
import { JobsPkScraper } from "../lib/scraping/scrapers/jobs-pk-scraper"
import { FPSCScraper } from "../lib/scraping/scrapers/fpsc-scraper"

async function runJobScrapers() {
  console.log("[v0] Starting Pakistan Job Scraping System")
  console.log("[v0] =====================================")

  const startTime = new Date()

  try {
    // Initialize scraper manager
    const manager = new ScraperManager({
      concurrentScrapers: 1, // Run scrapers sequentially to be respectful
      delayBetweenScrapers: 10000, // 10 second delay between scrapers
      enabledScrapers: ["Rozee.pk", "Jobs.pk", "FPSC"], // Enable specific scrapers
    })

    // Register all scrapers
    console.log("[v0] Registering scrapers...")
    manager.registerScraper("Rozee.pk", new RozeeScraper())
    manager.registerScraper("Jobs.pk", new JobsPkScraper())
    manager.registerScraper("FPSC", new FPSCScraper())

    console.log("[v0] Starting scraping process...")

    // Run all scrapers
    const results = await manager.runAll()

    // Get summary
    const summary = manager.getSummary(results)

    const endTime = new Date()
    const duration = endTime.getTime() - startTime.getTime()

    // Print results
    console.log("[v0] =====================================")
    console.log("[v0] SCRAPING COMPLETED")
    console.log("[v0] =====================================")
    console.log(`[v0] Total Duration: ${Math.round(duration / 1000)} seconds`)
    console.log(`[v0] Scrapers Run: ${summary.scraperCount}`)
    console.log(`[v0] Successful Scrapers: ${summary.successfulScrapers}`)
    console.log(`[v0] Total Jobs Found: ${summary.totalJobsFound}`)
    console.log(`[v0] New Jobs Added: ${summary.totalJobsAdded}`)
    console.log(`[v0] Jobs Updated: ${summary.totalJobsUpdated}`)
    console.log(`[v0] Total Errors: ${summary.totalErrors}`)
    console.log("[v0] =====================================")

    // Print individual scraper results
    console.log("[v0] Individual Scraper Results:")
    for (const [scraperName, stats] of results) {
      const scraperDuration = stats.endTime ? stats.endTime.getTime() - stats.startTime.getTime() : 0

      console.log(`[v0] ${scraperName}:`)
      console.log(`[v0]   - Duration: ${Math.round(scraperDuration / 1000)}s`)
      console.log(`[v0]   - Jobs Found: ${stats.jobsFound}`)
      console.log(`[v0]   - Jobs Added: ${stats.jobsAdded}`)
      console.log(`[v0]   - Jobs Updated: ${stats.jobsUpdated}`)
      console.log(`[v0]   - Errors: ${stats.errorsCount}`)
    }

    if (summary.totalJobsAdded > 0) {
      console.log(`[v0] ✅ Successfully added ${summary.totalJobsAdded} new jobs to the database!`)
    }

    if (summary.totalErrors > 0) {
      console.log(
        `[v0] ⚠️  ${summary.totalErrors} errors occurred during scraping. Check scraping_errors table for details.`,
      )
    }
  } catch (error) {
    console.error("[v0] Fatal error in scraping system:", error)
    process.exit(1)
  }
}

// Run the scrapers
runJobScrapers().catch(console.error)
