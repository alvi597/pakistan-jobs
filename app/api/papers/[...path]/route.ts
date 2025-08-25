import { NextResponse } from 'next/server'
import { promises as fs } from 'fs'
import path from 'path'

export async function GET(
  request: Request,
  { params }: { params: { path: string[] } }
) {
  try {
    // Join the path segments, sanitize to prevent directory traversal
    const filePath = path.join(process.cwd(), 'public', 'papers', ...params.path)
    
    // Security check to ensure the file is within the papers directory
    const papersDir = path.join(process.cwd(), 'public', 'papers')
    if (!filePath.startsWith(papersDir)) {
      return NextResponse.json({ error: 'Invalid path' }, { status: 400 })
    }
    
    // Check if file exists
    try {
      await fs.access(filePath)
    } catch {
      return NextResponse.json({ error: 'File not found' }, { status: 404 })
    }
    
    // Read the file
    const fileBuffer = await fs.readFile(filePath)
    
    // Convert Buffer to Uint8Array
    const uint8Array = new Uint8Array(fileBuffer)
    
    // Set appropriate headers for PDF
    const headers = new Headers()
    headers.set('Content-Type', 'application/pdf')
    headers.set('Content-Disposition', `inline; filename="${path.basename(filePath)}"`)
    
    return new NextResponse(uint8Array, { headers })
  } catch (error) {
    console.error('Error serving PDF:', error)
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
  }
}