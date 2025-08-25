// Database utilities for job scraping system
import { neon } from "@neondatabase/serverless"

const sql = neon(process.env.DATABASE_URL!)

export interface Job {
  title: string
  description?: string
  requirements?: string
  companyName: string
  companyWebsite?: string
  categorySlug?: string
  sourceJobId: string
  sourceUrl: string
  province?: string
  city?: string
  jobType?: string
  sector?: string
  experienceLevel?: string
  experienceYearsMin?: number
  experienceYearsMax?: number
  salaryMin?: number
  salaryMax?: number
  salaryCurrency?: string
  salaryPeriod?: string
  applicationDeadline?: string
  applicationEmail?: string
  applicationUrl?: string
  requiredSkills?: string[]
  preferredSkills?: string[]
  educationLevel?: string
  postedDate?: string
}

export interface ScrapingSession {
  sourceId: number
  jobsFound: number
  jobsAdded: number
  jobsUpdated: number
  errorsCount: number
  notes?: string
}

export class JobDatabase {
  // Start a new scraping session
  static async startScrapingSession(sourceName: string): Promise<number> {
    const result = await sql`
      INSERT INTO scraping_sessions (source_id, started_at, status)
      SELECT id, NOW(), 'running'
      FROM job_sources 
      WHERE name = ${sourceName}
      RETURNING id
    `
    return result[0].id
  }

  // Complete a scraping session
  static async completeScrapingSession(sessionId: number, stats: Partial<ScrapingSession>): Promise<void> {
    await sql`
      UPDATE scraping_sessions 
      SET completed_at = NOW(),
          status = 'completed',
          jobs_found = ${stats.jobsFound || 0},
          jobs_added = ${stats.jobsAdded || 0},
          jobs_updated = ${stats.jobsUpdated || 0},
          errors_count = ${stats.errorsCount || 0},
          notes = ${stats.notes || ""}
      WHERE id = ${sessionId}
    `
  }

  // Log scraping error
  static async logError(
    sessionId: number,
    sourceName: string,
    errorType: string,
    errorMessage: string,
    url?: string,
    stackTrace?: string,
  ): Promise<void> {
    await sql`
      INSERT INTO scraping_errors (session_id, source_id, error_type, error_message, url, stack_trace)
      SELECT ${sessionId}, js.id, ${errorType}, ${errorMessage}, ${url || ""}, ${stackTrace || ""}
      FROM job_sources js
      WHERE js.name = ${sourceName}
    `
  }

  // Get or create company
  static async getOrCreateCompany(name: string, website?: string): Promise<number> {
    // First try to find existing company
    const existing = await sql`
      SELECT id FROM companies WHERE LOWER(name) = LOWER(${name})
    `

    if (existing.length > 0) {
      return existing[0].id
    }

    // Create new company
    const result = await sql`
      INSERT INTO companies (name, website)
      VALUES (${name}, ${website || ""})
      RETURNING id
    `
    return result[0].id
  }

  // Get category ID by slug
  static async getCategoryId(slug: string): Promise<number | null> {
    const result = await sql`
      SELECT id FROM job_categories WHERE slug = ${slug}
    `
    return result.length > 0 ? result[0].id : null
  }

  // Save or update job
  static async saveJob(job: Job, sourceName: string): Promise<{ isNew: boolean; jobId: number }> {
    const companyId = await this.getOrCreateCompany(job.companyName, job.companyWebsite)
    const categoryId = job.categorySlug ? await this.getCategoryId(job.categorySlug) : null

    // Check if job already exists
    const existing = await sql`
      SELECT id FROM jobs j
      JOIN job_sources js ON j.source_id = js.id
      WHERE js.name = ${sourceName} AND j.source_job_id = ${job.sourceJobId}
    `

    if (existing.length > 0) {
      // Update existing job
      const jobId = existing[0].id
      await sql`
        UPDATE jobs SET
          title = ${job.title},
          description = ${job.description || ""},
          requirements = ${job.requirements || ""},
          company_id = ${companyId},
          category_id = ${categoryId},
          source_url = ${job.sourceUrl},
          province = ${job.province || ""},
          city = ${job.city || ""},
          job_type = ${job.jobType || ""},
          sector = ${job.sector || ""},
          experience_level = ${job.experienceLevel || ""},
          experience_years_min = ${job.experienceYearsMin || null},
          experience_years_max = ${job.experienceYearsMax || null},
          salary_min = ${job.salaryMin || null},
          salary_max = ${job.salaryMax || null},
          salary_currency = ${job.salaryCurrency || "PKR"},
          salary_period = ${job.salaryPeriod || ""},
          application_deadline = ${job.applicationDeadline || null},
          application_email = ${job.applicationEmail || ""},
          application_url = ${job.applicationUrl || ""},
          required_skills = ${job.requiredSkills || []},
          preferred_skills = ${job.preferredSkills || []},
          education_level = ${job.educationLevel || ""},
          posted_date = ${job.postedDate || null},
          last_updated = NOW()
        WHERE id = ${jobId}
      `
      return { isNew: false, jobId }
    } else {
      // Insert new job
      const result = await sql`
        INSERT INTO jobs (
          title, description, requirements, company_id, category_id, source_id,
          source_job_id, source_url, province, city, job_type, sector,
          experience_level, experience_years_min, experience_years_max,
          salary_min, salary_max, salary_currency, salary_period,
          application_deadline, application_email, application_url,
          required_skills, preferred_skills, education_level, posted_date
        )
        SELECT 
          ${job.title}, ${job.description || ""}, ${job.requirements || ""}, 
          ${companyId}, ${categoryId}, js.id,
          ${job.sourceJobId}, ${job.sourceUrl}, ${job.province || ""}, ${job.city || ""},
          ${job.jobType || ""}, ${job.sector || ""}, ${job.experienceLevel || ""},
          ${job.experienceYearsMin || null}, ${job.experienceYearsMax || null},
          ${job.salaryMin || null}, ${job.salaryMax || null}, 
          ${job.salaryCurrency || "PKR"}, ${job.salaryPeriod || ""},
          ${job.applicationDeadline || null}, ${job.applicationEmail || ""}, 
          ${job.applicationUrl || ""}, ${job.requiredSkills || []}, 
          ${job.preferredSkills || []}, ${job.educationLevel || ""}, 
          ${job.postedDate || null}
        FROM job_sources js
        WHERE js.name = ${sourceName}
        RETURNING id
      `
      return { isNew: true, jobId: result[0].id }
    }
  }

  // Update job source last scraped time
  static async updateSourceLastScraped(sourceName: string): Promise<void> {
    await sql`
      UPDATE job_sources 
      SET last_scraped_at = NOW() 
      WHERE name = ${sourceName}
    `
  }
}
