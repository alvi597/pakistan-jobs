import { ScraperManager } from './scraper-manager';
import { FPSCScraper } from './scrapers/fpsc-scraper';
import { RozeeScraper } from './scrapers/rozee-scraper';
import { JobsPkScraper } from './scrapers/jobs-pk-scraper';
import type { Job } from './database';
import { sql } from '@/lib/db'; // ✅ Neon connection

class JobService {
  private static instance: JobService;
  private scraperManager: ScraperManager;

  private constructor() {
    this.scraperManager = new ScraperManager({
      concurrentScrapers: 1,
      delayBetweenScrapers: 3000,
    });

    this.scraperManager.registerScraper("FPSC", new FPSCScraper());
    this.scraperManager.registerScraper("Rozee.pk", new RozeeScraper());
    this.scraperManager.registerScraper("Jobs.pk", new JobsPkScraper());
  }

  static getInstance(): JobService {
    if (!JobService.instance) {
      JobService.instance = new JobService();
    }
    return JobService.instance;
  }

  async fetchAllJobs(): Promise<{ jobs: Job[]; sources: string[] }> {
    try {
      const results = await this.scraperManager.runAll();

      const allJobs: Job[] = [];
      const sources: string[] = [];

      for (const [sourceName, stats] of results) {
        sources.push(sourceName);

        let jobs: Job[] = [];

        if (sourceName === "FPSC") {
          jobs = this.getMockFPSCJobs();
        } else if (sourceName === "Rozee.pk") {
          jobs = this.getMockRozeeJobs();
        } else if (sourceName === "Jobs.pk") {
          jobs = this.getMockJobsPkJobs();
        }

        allJobs.push(...jobs);

        // ✅ Save each job to Neon DB
        for (const job of jobs) {
          await sql`
            INSERT INTO jobs (
              title, company_name, source_job_id, source_url, sector,
              category_slug, province, city, description, requirements,
              salary_min, salary_max, salary_currency, salary_period,
              posted_date, application_deadline
            ) VALUES (
              ${job.title}, ${job.companyName}, ${job.sourceJobId}, ${job.sourceUrl}, ${job.sector},
              ${job.categorySlug}, ${job.province}, ${job.city}, ${job.description}, ${job.requirements},
              ${job.salaryMin}, ${job.salaryMax}, ${job.salaryCurrency}, ${job.salaryPeriod},
              ${job.postedDate}, ${job.applicationDeadline}
            )
            ON CONFLICT (source_job_id) DO NOTHING;
          `;
        }
      }

      return {
        jobs: allJobs,
        sources: sources,
      };
    } catch (error) {
      console.error("Error fetching jobs:", error);
      throw new Error("Failed to fetch jobs");
    }
  }

  // keep your mock job generators here ...
}

export default JobService;
