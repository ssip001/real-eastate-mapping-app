import { NextResponse } from 'next/server';
import { prisma } from '@/lib/database';

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;

    // Try to find REIT by database ID first
    let reit = await prisma.reit.findUnique({
      where: {
        id: id
      }
    });

    // If not found by database ID, try to find by JRN ID
    if (!reit) {
      reit = await prisma.reit.findFirst({
        where: {
          jrnId: parseInt(id)
        }
      });
    }

    if (!reit) {
      return NextResponse.json({ error: 'REIT not found' }, { status: 404 });
    }

    // Convert database format to frontend format
    const formattedData = {
      id: reit.id.toString(),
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
      occupancy: reit.occupancy
    };
    
    return NextResponse.json({ 
      data: formattedData,
      source: 'database'
    });
  } catch (error) {
    console.error('Error fetching REIT data:', error);
    return NextResponse.json({ error: 'Failed to fetch REIT data' }, { status: 500 });
  }
}
