import { NextResponse } from 'next/server';
import { prisma } from '@/lib/database';

export async function GET() {
  try {
    // Fetch REIT data from database
    const reits = await prisma.reit.findMany({
      orderBy: {
        jrnId: 'asc'
      }
    });

    // Convert database format to frontend format
    const formattedData = reits.map(reit => ({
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
    }));
    
    return NextResponse.json({ 
      data: formattedData, 
      count: formattedData.length,
      source: 'database'
    });
  } catch (error) {
    console.error('Error fetching REIT data:', error);
    return NextResponse.json({ error: 'Failed to fetch REIT data' }, { status: 500 });
  }
}

