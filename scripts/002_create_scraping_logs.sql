-- Creating tables to track scraping activities and errors

-- Scraping sessions table to track each scraping run
CREATE TABLE IF NOT EXISTS scraping_sessions (
    id SERIAL PRIMARY KEY,
    source_id INTEGER REFERENCES job_sources(id),
    started_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    completed_at TIMESTAMP,
    status VARCHAR(20) DEFAULT 'running', -- running, completed, failed
    jobs_found INTEGER DEFAULT 0,
    jobs_added INTEGER DEFAULT 0,
    jobs_updated INTEGER DEFAULT 0,
    errors_count INTEGER DEFAULT 0,
    notes TEXT
);

-- Scraping errors table to log any issues
CREATE TABLE IF NOT EXISTS scraping_errors (
    id SERIAL PRIMARY KEY,
    session_id INTEGER REFERENCES scraping_sessions(id),
    source_id INTEGER REFERENCES job_sources(id),
    error_type VARCHAR(100), -- network, parsing, validation, etc.
    error_message TEXT,
    url VARCHAR(500),
    occurred_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    stack_trace TEXT
);

-- Job updates history to track changes
CREATE TABLE IF NOT EXISTS job_updates (
    id SERIAL PRIMARY KEY,
    job_id INTEGER REFERENCES jobs(id),
    field_name VARCHAR(100),
    old_value TEXT,
    new_value TEXT,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_by VARCHAR(100) DEFAULT 'scraper'
);

-- Create indexes
CREATE INDEX IF NOT EXISTS idx_scraping_sessions_source ON scraping_sessions(source_id);
CREATE INDEX IF NOT EXISTS idx_scraping_sessions_started_at ON scraping_sessions(started_at);
CREATE INDEX IF NOT EXISTS idx_scraping_errors_session ON scraping_errors(session_id);
CREATE INDEX IF NOT EXISTS idx_scraping_errors_source ON scraping_errors(source_id);
CREATE INDEX IF NOT EXISTS idx_job_updates_job_id ON job_updates(job_id);
