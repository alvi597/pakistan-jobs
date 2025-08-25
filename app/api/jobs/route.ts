import { NextResponse } from 'next/server';
import JobService from '@/lib/scraping/job-service';

// Increase the timeout for scraping operations
export const maxDuration = 300; // 5 minutes

export async function GET(request: Request) {
  try {
    const jobService = JobService.getInstance();
    const result = await jobService.fetchAllJobs();

    return NextResponse.json({
      success: true,
      jobs: result.jobs,
      sources: result.sources,
      count: result.jobs.length,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error in jobs API route:', error);
    return NextResponse.json(
      { 
        success: false, 
        error: 'Failed to fetch jobs',
        message: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}