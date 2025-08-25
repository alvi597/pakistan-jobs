// Script to run a single scraper for testing
import { ScraperManager } from "../lib/scraping/scraper-manager"
import { RozeeScraper } from "../lib/scraping/scrapers/rozee-scraper"
import { JobsPkScraper } from "../lib/scraping/scrapers/jobs-pk-scraper"
import { FPSCScraper } from "../lib/scraping/scrapers/fpsc-scraper"

async function runSingleScraper(scraperName: string) {
  console.log(`[v0] Running single scraper: ${scraperName}`)

  const manager = new ScraperManager()

  // Register scrapers
  manager.registerScraper("Rozee.pk", new RozeeScraper())
  manager.registerScraper("Jobs.pk", new JobsPkScraper())
  manager.registerScraper("FPSC", new FPSCScraper())

  const startTime = new Date()
  const result = await manager.runScraper(scraperName)
  const endTime = new Date()

  if (result) {
    const duration = endTime.getTime() - startTime.getTime()
    console.log(`[v0] Scraper ${scraperName} completed in ${Math.round(duration / 1000)} seconds`)
    console.log(`[v0] Jobs Found: ${result.jobsFound}`)
    console.log(`[v0] Jobs Added: ${result.jobsAdded}`)
    console.log(`[v0] Jobs Updated: ${result.jobsUpdated}`)
    console.log(`[v0] Errors: ${result.errorsCount}`)
  } else {
    console.log(`[v0] Scraper ${scraperName} not found`)
  }
}

// Get scraper name from command line argument or default to Rozee.pk
const scraperName = process.argv[2] || "Rozee.pk"
runSingleScraper(scraperName).catch(console.error)
