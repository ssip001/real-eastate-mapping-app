import { PrismaClient } from '@prisma/client'
import { reitMockupData } from '../lib/reit-mockup-data'
import { mockProperties as propertyMockupData } from '../lib/map-mockup-data'
import { transactionDetails as transactionMockupData } from '../lib/transaction-mockup-data'

const prisma = new PrismaClient()

async function main() {
  console.log('🌱 Starting database seeding...')

  // Clear existing data
  await prisma.transaction.deleteMany()
  await prisma.property.deleteMany()
  await prisma.reit.deleteMany()

  console.log('🗑️ Cleared existing data')

  // Seed REITs
  console.log('📊 Seeding REITs...')
  for (const reitData of reitMockupData) {
    await prisma.reit.create({
      data: {
        jrnId: reitData.jrnId,
        tseId: reitData.tseId,
        name: reitData.reitName,
        type: reitData.type as any,
        ipoDate: reitData.ipoDate,
        fiscalPeriod: reitData.fiscalPeriod,
        creditRating: reitData.creditRating,
        marketCap: reitData.marketCap,
        purchasePrice: reitData.purchasePrice,
        bookValue: reitData.bookValue,
        appraisalValue: reitData.appraisalValue,
        appraisalVsBv: parseFloat((reitData.appraisalVsBY || '0').replace('%', '')),
        navRatio: reitData.navRatio,
        dividendYield: reitData.dividendYield,
        noiYield: reitData.noiYield,
        numAssets: reitData.numberOfAssets,
        buildingAge: parseInt((reitData.buildingAge || '0').replace('Yr', '')),
        occupancy: parseFloat(reitData.occupancy),
      }
    })
  }

  console.log(`✅ Seeded ${reitMockupData.length} REITs`)

  // Seed Properties
  console.log('🏢 Seeding Properties...')
  for (const propertyData of propertyMockupData) {
    await prisma.property.create({
      data: {
        id: propertyData.id,
        name: propertyData.name,
        reitName: propertyData.reitName,
        type: propertyData.type as any,
        yearBuilt: propertyData.yearBuilt,
        yearBuiltDate: propertyData.yearBuiltDate,
        nra: propertyData.nra,
        acquisitionPrice: propertyData.acquisitionPrice,
        acquisitionPricePerTsubo: propertyData.acquisitionPricePerTsubo,
        appraisalValue: propertyData.appraisalValue,
        appraisalValuePerTsubo: propertyData.appraisalValuePerTsubo,
        noiYield: propertyData.noiYield,
        location: propertyData.location,
        coordinates: propertyData.coordinates,
        floors: propertyData.floors,
        landArea: propertyData.landArea,
        gba: propertyData.gba,
        units: propertyData.units,
        occupancy: propertyData.occupancy,
        nearestStation: propertyData.nearestStation,
        yearAcquired: propertyData.yearAcquired,
        noiAtAcquisition: propertyData.noiAtAcquisition,
        appraisalDate: propertyData.appraisalDate,
        ltmNoi: propertyData.ltmNoi,
        reitWebsite: propertyData.reitWebsite,
      }
    })
  }

  console.log(`✅ Seeded ${propertyMockupData.length} Properties`)

  // Seed Transactions
  console.log('💼 Seeding Transactions...')
  for (const transactionData of transactionMockupData) {
    await prisma.transaction.create({
      data: {
        id: transactionData.id,
        type: transactionData.type as any,
        object: transactionData.object,
        desc: transactionData.desc,
        date: transactionData.date,
        imgUrl: transactionData.imgUrl,
        doesLike: transactionData.doesLike,
        transactionDate: transactionData.transactionDate,
        prefecture: transactionData.prefecture,
        transactionValue: transactionData.transactionValue,
        valuePerTsubo: transactionData.valuePerTsubo,
        appraisalNOIYield: transactionData.appraisalNOIYield,
        propertyName: transactionData.propertyName,
        propertyNameJP: transactionData.propertyNameJP,
        yearBuilt: transactionData.yearBuilt,
        floors: transactionData.floors,
        landArea: transactionData.landArea,
        gba: transactionData.gba,
        nra: transactionData.nra,
        units: transactionData.units,
        occupancy: transactionData.occupancy,
        location: transactionData.location,
        reitName: transactionData.reitName,
        reitTicker: transactionData.reitTicker,
        yearAcquired: transactionData.yearAcquired,
        acquisitionValue: transactionData.acquisitionValue,
        valuePerNRA: transactionData.valuePerNRA,
        noiYield: transactionData.noiYield,
        noiAtAcquisition: transactionData.noiAtAcquisition,
        latestAppraisalValue: transactionData.latestAppraisalValue,
        appraisalValuePerNRA: transactionData.appraisalValuePerNRA,
        appraisalDate: transactionData.appraisalDate,
        ltmNOI: transactionData.ltmNOI,
        newsArticle: transactionData.newsArticle,
      }
    })
  }

  console.log(`✅ Seeded ${transactionMockupData.length} Transactions`)

  console.log('🎉 Database seeding completed!')
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
