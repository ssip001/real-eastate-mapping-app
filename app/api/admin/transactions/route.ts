import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/database';

export async function GET() {
  try {
    // Check if we're in build mode
    if (process.env.NODE_ENV === 'production' && !process.env.DATABASE_URL) {
      return NextResponse.json({ data: [], count: 0 });
    }
    
    const transactions = await prisma.transaction.findMany({
      include: {
        property: true,
        reit: true
      }
    });
    
    return NextResponse.json({ data: transactions, count: transactions.length });
  } catch (error) {
    console.error('Error fetching transactions:', error);
    // Return empty data instead of error during build
    if (process.env.NODE_ENV === 'production') {
      return NextResponse.json({ data: [], count: 0 });
    }
    return NextResponse.json({ error: 'Failed to fetch transaction data' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const data = await request.json();
    
    // Validate data structure
    if (!Array.isArray(data)) {
      return NextResponse.json({ error: 'Data must be an array' }, { status: 400 });
    }
    
    // Clear existing data and insert new data
    await prisma.transaction.deleteMany();
    
    const createdTransactions = await prisma.transaction.createMany({
      data: data.map(transaction => ({
        id: transaction.id,
        type: transaction.type,
        object: transaction.object,
        desc: transaction.desc,
        date: transaction.date,
        imgUrl: transaction.imgUrl,
        doesLike: transaction.doesLike,
        transactionDate: transaction.transactionDate,
        prefecture: transaction.prefecture,
        transactionValue: transaction.transactionValue,
        valuePerTsubo: transaction.valuePerTsubo,
        appraisalNOIYield: transaction.appraisalNOIYield,
        propertyName: transaction.propertyName,
        propertyNameJP: transaction.propertyNameJP,
        yearBuilt: transaction.yearBuilt,
        floors: transaction.floors,
        landArea: transaction.landArea,
        gba: transaction.gba,
        nra: transaction.nra,
        units: transaction.units,
        occupancy: transaction.occupancy,
        location: transaction.location,
        reitName: transaction.reitName,
        reitTicker: transaction.reitTicker,
        yearAcquired: transaction.yearAcquired,
        acquisitionValue: transaction.acquisitionValue,
        valuePerNRA: transaction.valuePerNRA,
        noiYield: transaction.noiYield,
        noiAtAcquisition: transaction.noiAtAcquisition,
        latestAppraisalValue: transaction.latestAppraisalValue,
        appraisalValuePerNRA: transaction.appraisalValuePerNRA,
        appraisalDate: transaction.appraisalDate,
        ltmNOI: transaction.ltmNOI,
        newsArticle: transaction.newsArticle,
      }))
    });
    
    return NextResponse.json({ 
      message: 'Transaction data saved successfully', 
      count: createdTransactions.count 
    });
  } catch (error) {
    console.error('Error saving transactions:', error);
    
    let errorMessage = 'Failed to save transaction data';
    let errorCode = 'UNKNOWN_ERROR';
    let errorDetails = 'An unexpected error occurred';
    
    // Handle Prisma errors
    if (error && typeof error === 'object' && 'code' in error) {
      errorCode = error.code as string;
      
      switch (error.code) {
        case 'P2002':
          errorMessage = 'Unique constraint failed: Duplicate transaction ID detected';
          errorDetails = 'Some records have duplicate transaction IDs. Please ensure all IDs are unique.';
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
      message: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const { id, updates } = await request.json();
    
    // Find and update record
    const updatedTransaction = await prisma.transaction.update({
      where: { id },
      data: updates
    });
    
    return NextResponse.json({ 
      message: 'Transaction record updated successfully',
      data: updatedTransaction 
    });
  } catch (error) {
    console.error('Error updating transaction:', error);
    if (error && typeof error === 'object' && 'code' in error && error.code === 'P2025') {
      return NextResponse.json({ error: 'Transaction record not found' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Failed to update transaction record' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { id } = await request.json();
    
    // Try to delete by database ID first
    try {
      await prisma.transaction.delete({
        where: { id }
      });
      
      return NextResponse.json({ message: 'Transaction record deleted successfully' });
    } catch (deleteError) {
      // If not found by ID, try to find by propertyName (for frontend-generated IDs)
      if (deleteError && typeof deleteError === 'object' && 'code' in deleteError && deleteError.code === 'P2025') {
        // Try to find by propertyName if the ID looks like a frontend-generated ID
        if (typeof id === 'string' && id.startsWith('transaction-')) {
          // For transactions, we'll try to find by propertyName since there's no unique identifier like jrnId
          // This is a fallback - ideally the frontend should use real database IDs
          const transactionToDelete = await prisma.transaction.findFirst({
            where: { propertyName: { contains: id.replace('transaction-', '') } }
          });
          
          if (transactionToDelete) {
            await prisma.transaction.delete({
              where: { id: transactionToDelete.id }
            });
            
            return NextResponse.json({ message: 'Transaction record deleted successfully' });
          }
        }
      }
      
      // Re-throw the original error if we couldn't handle it
      throw deleteError;
    }
    
  } catch (error) {
    console.error('Error deleting transaction:', error);
    if (error && typeof error === 'object' && 'code' in error && error.code === 'P2025') {
      return NextResponse.json({ error: 'Transaction record not found' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Failed to delete transaction record' }, { status: 500 });
  }
}

