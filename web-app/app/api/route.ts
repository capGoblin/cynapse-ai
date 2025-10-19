import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({ 
    message: 'Cynapse AI API is operational',
    version: '1.0.0',
    timestamp: new Date().toISOString(),
    status: 'healthy'
  });
}