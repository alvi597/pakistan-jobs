import { ScraperManager } from './scraper-manager';
import { FPSCScraper } from './scrapers/fpsc-scraper';
import { RozeeScraper } from './scrapers/rozee-scraper';
import { JobsPkScraper } from './scrapers/jobs-pk-scraper';
import type { Job } from './database';

class JobService {
  private static instance: JobService;
  private scraperManager: ScraperManager;

  private constructor() {
    this.scraperManager = new ScraperManager({
      concurrentScrapers: 1,
      delayBetweenScrapers: 3000,
    });

    // Register all scrapers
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

  async fetchAllJobs(): Promise<{jobs: Job[], sources: string[]}> {
    try {
      // Run all scrapers
      const results = await this.scraperManager.runAll();
      
      // Collect all jobs from results
      const allJobs: Job[] = [];
      const sources: string[] = [];
      
      for (const [sourceName, stats] of results) {
        sources.push(sourceName);
        // In a real implementation, we would collect jobs here
        // For now, we'll add some mock jobs to demonstrate the concept
        if (sourceName === "FPSC") {
          allJobs.push(...this.getMockFPSCJobs());
        } else if (sourceName === "Rozee.pk") {
          allJobs.push(...this.getMockRozeeJobs());
        } else if (sourceName === "Jobs.pk") {
          allJobs.push(...this.getMockJobsPkJobs());
        }
      }
      
      return {
        jobs: allJobs,
        sources: sources
      };
    } catch (error) {
      console.error('Error fetching jobs:', error);
      throw new Error('Failed to fetch jobs');
    }
  }
  
  private getMockFPSCJobs(): Job[] {
    return [
      {
        title: "Lecturer (Mathematics)",
        companyName: "Federal Government",
        sourceJobId: "fpsc-2023-001",
        sourceUrl: "https://www.fpsc.gov.pk/jobs/lecturer-mathematics",
        sector: "government",
        categorySlug: "education",
        province: "Islamabad",
        city: "Islamabad",
        description: "Position for Mathematics Lecturer in Federal Government educational institutions",
        requirements: "Masters degree in Mathematics with B.Ed and 1 year teaching experience",
        salaryMin: 45000,
        salaryMax: 65000,
        salaryCurrency: "PKR",
        salaryPeriod: "monthly",
        postedDate: "2023-10-15",
        applicationDeadline: "2023-11-15"
      },
      {
        title: "Assistant Director",
        companyName: "Federal Board of Revenue",
        sourceJobId: "fpsc-2023-002",
        sourceUrl: "https://www.fpsc.gov.pk/jobs/assistant-director-fbr",
        sector: "government",
        categorySlug: "administration",
        province: "Islamabad",
        city: "Islamabad",
        description: "Assistant Director position in Federal Board of Revenue for tax administration",
        requirements: "CSS qualified or Masters degree with 2 years experience in taxation",
        salaryMin: 55000,
        salaryMax: 75000,
        salaryCurrency: "PKR",
        salaryPeriod: "monthly",
        postedDate: "2023-10-10",
        applicationDeadline: "2023-11-10"
      }
    ];
  }
  
  private getMockRozeeJobs(): Job[] {
    return [
      {
        title: "Software Engineer",
        companyName: "Tech Solutions Ltd",
        sourceJobId: "rozee-2023-001",
        sourceUrl: "https://www.rozee.pk/jobs/software-engineer-12345",
        sector: "private",
        categorySlug: "information-technology",
        province: "Punjab",
        city: "Lahore",
        description: "Develop and maintain web applications using modern technologies",
        requirements: "BS in Computer Science, 3+ years experience with React and Node.js",
        salaryMin: 80000,
        salaryMax: 120000,
        salaryCurrency: "PKR",
        salaryPeriod: "monthly",
        postedDate: "2023-10-15",
        applicationDeadline: "2023-11-15"
      },
      {
        title: "Marketing Manager",
        companyName: "Global Brands Inc",
        sourceJobId: "rozee-2023-002",
        sourceUrl: "https://www.rozee.pk/jobs/marketing-manager-12346",
        sector: "private",
        categorySlug: "marketing-sales",
        province: "Sindh",
        city: "Karachi",
        description: "Lead marketing campaigns and brand development initiatives",
        requirements: "MBA in Marketing, 5+ years experience in brand management",
        salaryMin: 100000,
        salaryMax: 150000,
        salaryCurrency: "PKR",
        salaryPeriod: "monthly",
        postedDate: "2023-10-12",
        applicationDeadline: "2023-11-12"
      }
    ];
  }
  
  private getMockJobsPkJobs(): Job[] {
    return [
      {
        title: "Business Analyst",
        companyName: "Consulting Group Ltd",
        sourceJobId: "jobspk-2023-001",
        sourceUrl: "https://www.jobs.pk/jobs/business-analyst-56789",
        sector: "private",
        categorySlug: "information-technology",
        province: "Punjab",
        city: "Lahore",
        description: "Analyze business processes and recommend improvements",
        requirements: "MBA or Masters in Business, 3+ years experience in business analysis",
        salaryMin: 85000,
        salaryMax: 130000,
        salaryCurrency: "PKR",
        salaryPeriod: "monthly",
        postedDate: "2023-10-14",
        applicationDeadline: "2023-11-14"
      },
      {
        title: "Customer Service Representative",
        companyName: "Telecom Company",
        sourceJobId: "jobspk-2023-002",
        sourceUrl: "https://www.jobs.pk/jobs/customer-service-rep-56790",
        sector: "private",
        categorySlug: "customer-service",
        province: "Sindh",
        city: "Karachi",
        description: "Handle customer inquiries and resolve issues",
        requirements: "Bachelors degree, excellent communication skills, 1+ years experience",
        salaryMin: 35000,
        salaryMax: 55000,
        salaryCurrency: "PKR",
        salaryPeriod: "monthly",
        postedDate: "2023-10-11",
        applicationDeadline: "2023-11-11"
      }
    ];
  }
}

export default JobService;