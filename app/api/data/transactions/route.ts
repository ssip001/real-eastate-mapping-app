import { NextResponse } from 'next/server';

// In real implementation, this would fetch from your database
// For now, we'll import the mock data as a fallback
import { transactionDetails } from '@/lib/transaction-mockup-data';

export async function GET() {
  try {
    // In production, this would fetch from database
    // const data = await fetchFromDatabase('transactions');
    
    // For now, return mock data
    return NextResponse.json({ 
      data: transactionDetails, 
      count: transactionDetails.length,
      source: 'mock' // Indicates this is mock data
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch transaction data' }, { status: 500 });
  }
}



