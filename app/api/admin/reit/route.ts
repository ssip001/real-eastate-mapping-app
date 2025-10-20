import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/database';

export async function GET() {
  try {
    // Check if we're in build mode or if Prisma client is not available
    if (process.env.NODE_ENV === 'production' && !process.env.DATABASE_URL) {
      return NextResponse.json({ data: [], count: 0 });
    }
    
    // Try to use Prisma client
    try {
      const reits = await prisma.reit.findMany({
        include: {
          properties: true,
          transactions: true
        }
      });
      
      return NextResponse.json({ data: reits, count: reits.length });
    } catch (prismaError) {
      console.error('Prisma client error:', prismaError);
      
      // If Prisma client fails, return empty data with a helpful message
      if (prismaError && typeof prismaError === 'object' && 'message' in prismaError) {
        const errorMessage = prismaError.message as string;
        if (errorMessage.includes('did not initialize')) {
          console.log('Prisma client not initialized, returning empty data');
          return NextResponse.json({ 
            data: [], 
            count: 0,
            message: 'Database not initialized. Please run "npx prisma generate" and restart the server.'
          });
        }
      }
      
      throw prismaError;
    }
  } catch (error) {
    console.error('Error fetching REITs:', error);
    
    // Return empty data instead of error during build or when database is not available
    if (process.env.NODE_ENV === 'production') {
      return NextResponse.json({ data: [], count: 0 });
    }
    
    return NextResponse.json({ 
      error: 'Failed to fetch REIT data',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    
    // Validate data structure
    if (!Array.isArray(data)) {
      return NextResponse.json({ error: 'Data must be an array' }, { status: 400 });
    }
    
    // Check for duplicate JRN IDs and TSE IDs before saving
    const jrnIds = data.map(reit => reit.jrnId);
    const tseIds = data.map(reit => reit.tseId);
    
    const duplicateJrnIds = jrnIds.filter((id, index) => jrnIds.indexOf(id) !== index);
    const duplicateTseIds = tseIds.filter((id, index) => tseIds.indexOf(id) !== index);
    
    if (duplicateJrnIds.length > 0 || duplicateTseIds.length > 0) {
      let errorMessage = 'Duplicate IDs detected in the data:\n';
      if (duplicateJrnIds.length > 0) {
        errorMessage += `- Duplicate JRN IDs: ${duplicateJrnIds.join(', ')}\n`;
      }
      if (duplicateTseIds.length > 0) {
        errorMessage += `- Duplicate TSE IDs: ${duplicateTseIds.join(', ')}\n`;
      }
      errorMessage += '\nPlease ensure all JRN IDs and TSE IDs are unique before saving.';
      
      return NextResponse.json({ 
        error: errorMessage,
        code: 'P2002',
        details: 'Unique constraint violation - duplicate IDs found'
      }, { status: 400 });
    }
    
    // Clear existing data and insert new data
    await prisma.reit.deleteMany();
    
    const createdREITs = await prisma.reit.createMany({
      data: data.map(reit => ({
        jrnId: reit.jrnId,
        tseId: reit.tseId,
        name: reit.name,
        type: reit.type,
        ipoDate: reit.ipoDate,
        fiscalPeriod: reit.fiscalPeriod,
        creditRating: reit.creditRating,
        marketCap: reit.marketCap,
        purchasePrice: reit.purchasePrice,
        bookValue: reit.bookValue,
        appraisalValue: reit.appraisalValue,
        appraisalVsBv: reit.appraisalVsBv,
        navRatio: reit.navRatio,
        dividendYield: reit.dividendYield,
        noiYield: reit.noiYield,
        numAssets: reit.numAssets,
        buildingAge: reit.buildingAge,
        occupancy: reit.occupancy,
      }))
    });
    
    return NextResponse.json({ 
      message: 'REIT data saved successfully', 
      count: createdREITs.count 
    });
  } catch (error) {
    console.error('Error saving REITs:', error);
    
    let errorMessage = 'Failed to save REIT data';
    let errorCode = 'UNKNOWN_ERROR';
    let errorDetails = 'An unexpected error occurred';
    
    // Handle Prisma errors
    if (error && typeof error === 'object' && 'code' in error) {
      errorCode = error.code as string;
      
      switch (error.code) {
        case 'P2002':
          errorMessage = 'Unique constraint failed: Duplicate JRN ID or TSE ID detected';
          errorDetails = 'Some records have duplicate JRN ID or TSE ID values. Please ensure all IDs are unique.';
          break;
        case 'P2003':
          errorMessage = 'Foreign key constraint failed';
          errorDetails = 'Referenced record does not exist';
          break;
        case 'P2025':
          errorMessage = 'Record not found';
          errorDetails = 'The requested record could not be found';
          break;
        default:
          errorMessage = `Database error: ${error instanceof Error ? error.message : 'Unknown error'}`;
          errorDetails = `Error code: ${error.code}`;
      }
    }
    
    return NextResponse.json({ 
      error: errorMessage,
      code: errorCode,
      details: errorDetails,
      message: error && typeof error === 'object' && 'message' in error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { id, updates } = await request.json();
    
    // Find and update record
    const updatedREIT = await prisma.reit.update({
      where: { id },
      data: updates
    });
    
    
    return NextResponse.json({ 
      message: 'REIT record updated successfully',
      data: updatedREIT 
    });
  } catch (error) {
    console.error('Error updating REIT:', error);
    if (error && typeof error === 'object' && 'code' in error && error.code === 'P2025') {
      return NextResponse.json({ error: 'REIT record not found' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Failed to update REIT record' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { id } = await request.json();
    
    // Try to delete by database ID first
    try {
      await prisma.reit.delete({
        where: { id }
      });
      
      return NextResponse.json({ message: 'REIT record deleted successfully' });
    } catch (deleteError) {
      // If not found by ID, try to find by jrnId (for frontend-generated IDs)
      if (deleteError && typeof deleteError === 'object' && 'code' in deleteError && deleteError.code === 'P2025') {
        // Try to find by jrnId if the ID looks like a frontend-generated ID
        if (typeof id === 'string' && id.startsWith('reit-')) {
          const jrnIdMatch = id.match(/reit-(\d+)/);
          if (jrnIdMatch) {
            const jrnId = parseInt(jrnIdMatch[1]);
            
            // Find the record by jrnId and delete it
            const reitToDelete = await prisma.reit.findUnique({
              where: { jrnId }
            });
            
            if (reitToDelete) {
              await prisma.reit.delete({
                where: { jrnId }
              });
              
              return NextResponse.json({ message: 'REIT record deleted successfully' });
            }
          }
        }
      }
      
      // Re-throw the original error if we couldn't handle it
      throw deleteError;
    }
    
  } catch (error) {
    console.error('Error deleting REIT:', error);
    if (error && typeof error === 'object' && 'code' in error && error.code === 'P2025') {
      return NextResponse.json({ error: 'REIT record not found' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Failed to delete REIT record' }, { status: 500 });
  }
}

