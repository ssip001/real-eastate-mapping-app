import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/database';

export async function GET() {
  try {
    // Check if we're in build mode
    if (process.env.NODE_ENV === 'production' && !process.env.DATABASE_URL) {
      return NextResponse.json({ data: [], count: 0 });
    }
    
    const properties = await prisma.property.findMany({
      include: {
        transactions: true
      }
    });
    
    return NextResponse.json({ data: properties, count: properties.length });
  } catch (error) {
    console.error('Error fetching properties:', error);
    // Return empty data instead of error during build
    if (process.env.NODE_ENV === 'production') {
      return NextResponse.json({ data: [], count: 0 });
    }
    return NextResponse.json({ error: 'Failed to fetch property data' }, { status: 500 });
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
    await prisma.property.deleteMany();
    
    const createdProperties = await prisma.property.createMany({
      data: data.map(property => ({
        id: property.id,
        name: property.name,
        reitName: property.reitName,
        type: property.type,
        yearBuilt: property.yearBuilt,
        yearBuiltDate: property.yearBuiltDate,
        nra: property.nra,
        acquisitionPrice: property.acquisitionPrice,
        acquisitionPricePerTsubo: property.acquisitionPricePerTsubo,
        appraisalValue: property.appraisalValue,
        appraisalValuePerTsubo: property.appraisalValuePerTsubo,
        noiYield: property.noiYield,
        location: property.location,
        coordinates: property.coordinates,
        floors: property.floors,
        landArea: property.landArea,
        gba: property.gba,
        units: property.units,
        occupancy: property.occupancy,
        nearestStation: property.nearestStation,
        yearAcquired: property.yearAcquired,
        noiAtAcquisition: property.noiAtAcquisition,
        appraisalDate: property.appraisalDate,
        ltmNoi: property.ltmNoi,
        reitWebsite: property.reitWebsite,
      }))
    });
    
    return NextResponse.json({ 
      message: 'Property data saved successfully', 
      count: createdProperties.count 
    });
  } catch (error) {
    console.error('Error saving properties:', error);
    
    let errorMessage = 'Failed to save property data';
    let errorCode = 'UNKNOWN_ERROR';
    let errorDetails = 'An unexpected error occurred';
    
    // Handle Prisma errors
    if (error && typeof error === 'object' && 'code' in error) {
      errorCode = error.code as string;
      
      switch (error.code) {
        case 'P2002':
          errorMessage = 'Unique constraint failed: Duplicate property ID detected';
          errorDetails = 'Some records have duplicate property IDs. Please ensure all IDs are unique.';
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
    const updatedProperty = await prisma.property.update({
      where: { id },
      data: updates
    });
    
    return NextResponse.json({ 
      message: 'Property record updated successfully',
      data: updatedProperty 
    });
  } catch (error) {
    console.error('Error updating property:', error);
    if (error && typeof error === 'object' && 'code' in error && error.code === 'P2025') {
      return NextResponse.json({ error: 'Property record not found' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Failed to update property record' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { id } = await request.json();
    
    // Try to delete by database ID first
    try {
      await prisma.property.delete({
        where: { id }
      });
      
      return NextResponse.json({ message: 'Property record deleted successfully' });
    } catch (deleteError) {
      // If not found by ID, try to find by name (for frontend-generated IDs)
      if (deleteError && typeof deleteError === 'object' && 'code' in deleteError && deleteError.code === 'P2025') {
        // Try to find by name if the ID looks like a frontend-generated ID
        if (typeof id === 'string' && id.startsWith('property-')) {
          // For properties, we'll try to find by name since there's no unique identifier like jrnId
          // This is a fallback - ideally the frontend should use real database IDs
          const propertyToDelete = await prisma.property.findFirst({
            where: { name: { contains: id.replace('property-', '') } }
          });
          
          if (propertyToDelete) {
            await prisma.property.delete({
              where: { id: propertyToDelete.id }
            });
            
            return NextResponse.json({ message: 'Property record deleted successfully' });
          }
        }
      }
      
      // Re-throw the original error if we couldn't handle it
      throw deleteError;
    }
    
  } catch (error) {
    console.error('Error deleting property:', error);
    if (error && typeof error === 'object' && 'code' in error && error.code === 'P2025') {
      return NextResponse.json({ error: 'Property record not found' }, { status: 404 });
    }
    return NextResponse.json({ error: 'Failed to delete property record' }, { status: 500 });
  }
}

