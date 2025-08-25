-- Creating comprehensive database schema for job scraping system

-- Companies table to store employer information
CREATE TABLE IF NOT EXISTS companies (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    description TEXT,
    website VARCHAR(255),
    logo_url VARCHAR(255),
    industry VARCHAR(100),
    size VARCHAR(50),
    location VARCHAR(255),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Job categories table
CREATE TABLE IF NOT EXISTS job_categories (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    slug VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Job sources table to track which site jobs came from
CREATE TABLE IF NOT EXISTS job_sources (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    base_url VARCHAR(255) NOT NULL,
    is_active BOOLEAN DEFAULT true,
    last_scraped_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Main jobs table
CREATE TABLE IF NOT EXISTS jobs (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    requirements TEXT,
    company_id INTEGER REFERENCES companies(id),
    category_id INTEGER REFERENCES job_categories(id),
    source_id INTEGER REFERENCES job_sources(id),
    source_job_id VARCHAR(100), -- Original job ID from source site
    source_url VARCHAR(500), -- Direct link to job posting
    
    -- Location information
    province VARCHAR(100),
    city VARCHAR(100),
    location_details TEXT,
    
    -- Job details
    job_type VARCHAR(50), -- full-time, part-time, contract, internship
    sector VARCHAR(50), -- government, private
    experience_level VARCHAR(50), -- entry, mid, senior
    experience_years_min INTEGER,
    experience_years_max INTEGER,
    
    -- Salary information
    salary_min INTEGER,
    salary_max INTEGER,
    salary_currency VARCHAR(10) DEFAULT 'PKR',
    salary_period VARCHAR(20), -- monthly, yearly
    
    -- Application details
    application_deadline DATE,
    application_method VARCHAR(100), -- email, online, in-person
    application_email VARCHAR(255),
    application_url VARCHAR(500),
    
    -- Skills and qualifications
    required_skills TEXT[], -- Array of required skills
    preferred_skills TEXT[], -- Array of preferred skills
    education_level VARCHAR(100),
    
    -- Metadata
    posted_date DATE,
    scraped_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_updated TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_active BOOLEAN DEFAULT true,
    is_featured BOOLEAN DEFAULT false,
    view_count INTEGER DEFAULT 0,
    
    -- Full text search
    search_vector tsvector,
    
    UNIQUE(source_id, source_job_id) -- Prevent duplicate jobs from same source
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_jobs_province ON jobs(province);
CREATE INDEX IF NOT EXISTS idx_jobs_city ON jobs(city);
CREATE INDEX IF NOT EXISTS idx_jobs_category ON jobs(category_id);
CREATE INDEX IF NOT EXISTS idx_jobs_company ON jobs(company_id);
CREATE INDEX IF NOT EXISTS idx_jobs_job_type ON jobs(job_type);
CREATE INDEX IF NOT EXISTS idx_jobs_sector ON jobs(sector);
CREATE INDEX IF NOT EXISTS idx_jobs_posted_date ON jobs(posted_date);
CREATE INDEX IF NOT EXISTS idx_jobs_is_active ON jobs(is_active);
CREATE INDEX IF NOT EXISTS idx_jobs_search_vector ON jobs USING gin(search_vector);

-- Function to update search vector
CREATE OR REPLACE FUNCTION update_job_search_vector() RETURNS trigger AS $$
BEGIN
    NEW.search_vector := to_tsvector('english', 
        COALESCE(NEW.title, '') || ' ' ||
        COALESCE(NEW.description, '') || ' ' ||
        COALESCE(NEW.requirements, '') || ' ' ||
        COALESCE(NEW.province, '') || ' ' ||
        COALESCE(NEW.city, '')
    );
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to automatically update search vector
CREATE TRIGGER update_job_search_vector_trigger
    BEFORE INSERT OR UPDATE ON jobs
    FOR EACH ROW EXECUTE FUNCTION update_job_search_vector();

-- Insert default job categories
INSERT INTO job_categories (name, slug, description) VALUES
('Information Technology', 'information-technology', 'Software development, IT support, cybersecurity'),
('Engineering', 'engineering', 'Civil, mechanical, electrical, and other engineering roles'),
('Healthcare', 'healthcare', 'Medical professionals, nurses, healthcare administration'),
('Education', 'education', 'Teachers, professors, educational administration'),
('Finance & Banking', 'finance-banking', 'Banking, accounting, financial services'),
('Marketing & Sales', 'marketing-sales', 'Digital marketing, sales representatives, business development'),
('Human Resources', 'human-resources', 'HR management, recruitment, employee relations'),
('Government Jobs', 'government-jobs', 'Civil service, public sector positions'),
('Customer Service', 'customer-service', 'Call center, customer support, client relations'),
('Manufacturing', 'manufacturing', 'Production, quality control, industrial operations')
ON CONFLICT (slug) DO NOTHING;

-- Insert job sources for Pakistani job sites
INSERT INTO job_sources (name, base_url) VALUES
('Rozee.pk', 'https://www.rozee.pk'),
('Jobs.pk', 'https://www.jobs.pk'),
('BrightSpire', 'https://www.brightspire.pk'),
('Mustakbil', 'https://www.mustakbil.com'),
('JobsAlert.pk', 'https://www.jobsalert.pk'),
('FPSC', 'https://www.fpsc.gov.pk'),
('PPSC', 'https://www.ppsc.gop.pk'),
('SPSC', 'https://www.spsc.gov.pk'),
('KPPSC', 'https://www.kppsc.gov.pk'),
('BPSC', 'https://www.bpsc.gob.pk')
ON CONFLICT (name) DO NOTHING;
