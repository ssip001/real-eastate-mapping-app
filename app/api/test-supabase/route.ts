import { NextResponse } from 'next/server'
import { supabase } from '@/lib/supabase'

export async function GET() {
  try {
    // Test basic Supabase connection with a simple query
    const { data, error } = await supabase
      .from('_supabase_migrations')
      .select('version')
      .limit(1)
    
    if (error) {
      // Try an even simpler approach - just test the connection
      const { data: testData, error: testError } = await supabase
        .from('pg_tables')
        .select('tablename')
        .limit(1)
      
      if (testError) {
        return NextResponse.json({ 
          status: 'error', 
          message: 'Supabase connection failed',
          error: testError.message,
          details: 'Database exists but may need tables created'
        }, { status: 500 })
      }
      
      return NextResponse.json({ 
        status: 'success', 
        message: 'Supabase connection successful (system tables)',
        data: testData,
        timestamp: new Date().toISOString()
      })
    }
    
    return NextResponse.json({ 
      status: 'success', 
      message: 'Supabase connection successful',
      data: data,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    console.error('Supabase test error:', error)
    return NextResponse.json({ 
      status: 'error', 
      message: 'Supabase test failed',
      error: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}
