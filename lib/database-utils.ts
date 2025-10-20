import { prisma } from './database'
import { supabase, supabaseAdmin } from './supabase'

// Database utility functions that can use either Prisma or Supabase
export class DatabaseUtils {
  // Prisma operations (for complex queries and relations)
  static get prisma() {
    return prisma
  }

  // Supabase operations (for real-time features, auth, etc.)
  static get supabase() {
    return supabase
  }

  static get supabaseAdmin() {
    return supabaseAdmin
  }

  // Helper function to test database connection
  static async testConnection() {
    try {
      // Test Supabase connection first (more reliable)
      const { error } = await supabase.from('properties').select('count').limit(1)
      if (error) {
        console.log('⚠️ Supabase connection test failed:', error.message)
        return false
      } else {
        console.log('✅ Supabase database connected successfully')
      }
      
      // Test Prisma connection with a simple query instead of $connect()
      try {
        await prisma.$queryRaw`SELECT 1`
        console.log('✅ Prisma database connected successfully')
      } catch (prismaError) {
        console.log('⚠️ Prisma connection test failed:', prismaError)
        // Don't fail the whole test if Prisma has issues
      }
      
      return true
    } catch (error) {
      console.error('❌ Database connection failed:', error)
      return false
    }
  }

  // Helper function to close database connections
  static async disconnect() {
    await prisma.$disconnect()
  }
}

