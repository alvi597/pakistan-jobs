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

        // ✅ Batch insert jobs into Neon instead of one by one
        if (jobs.length > 0) {
          await sql`
            INSERT INTO jobs ${sql(
              jobs.map(job => ({
                title: job.title,
                company_name: job.companyName,
                source_job_id: job.sourceJobId,
                source_url: job.sourceUrl,
                sector: job.sector,
                category_slug: job.categorySlug,
                province: job.province,
                city: job.city,
                description: job.description,
                requirements: job.requirements,
                salary_min: job.salaryMin,
                salary_max: job.salaryMax,
                salary_currency: job.salaryCurrency,
                salary_period: job.salaryPeriod,
                posted_date: new Date(job.postedDate),
                application_deadline: new Date(job.applicationDeadline),
              }))
            )}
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

