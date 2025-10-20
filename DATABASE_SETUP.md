# PostgreSQL + Prisma Setup Guide

This guide will help you set up PostgreSQL with Prisma for your real estate mapping application.

## Prerequisites

- Node.js 18+ installed
- PostgreSQL 14+ installed locally or access to a PostgreSQL database

## Installation Steps

### 1. Install Dependencies

```bash
npm install @prisma/client
npm install -D prisma tsx
```

### 2. Set Up Environment Variables

Create a `.env` file in your project root:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/real_estate_db?schema=public"

# Google Maps API Key
NEXT_PUBLIC_GOOGLE_MAPS_API_KEY="your_google_maps_api_key_here"
```

### 3. Set Up PostgreSQL Database

#### Option A: Local PostgreSQL
```bash
# Create database
createdb real_estate_db

# Or using psql
psql -U postgres
CREATE DATABASE real_estate_db;
```

#### Option B: Using Docker
```bash
docker run --name postgres-real-estate \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=real_estate_db \
  -p 5432:5432 \
  -d postgres:15
```

#### Option C: Cloud Database (Recommended for Production)
- **Supabase**: Free tier with PostgreSQL
- **Railway**: Easy PostgreSQL hosting
- **Neon**: Serverless PostgreSQL
- **AWS RDS**: Enterprise-grade solution

### 4. Generate Prisma Client

```bash
npm run db:generate
```

### 5. Push Schema to Database

```bash
npm run db:push
```

### 6. Seed the Database

```bash
npm run db:seed
```

## Available Scripts

- `npm run db:generate` - Generate Prisma client
- `npm run db:push` - Push schema changes to database
- `npm run db:migrate` - Create and run migrations
- `npm run db:studio` - Open Prisma Studio (database GUI)
- `npm run db:seed` - Seed database with sample data

## Database Schema

The schema includes three main models:

### Property
- Real estate property information
- Location data with coordinates
- Financial metrics (acquisition price, appraisal value, NOI yield)
- REIT association

### REIT
- Real Estate Investment Trust data
- Financial performance metrics
- Property portfolio information
- Market data (market cap, dividend yield, etc.)

### Transaction
- Property transaction records
- News articles and media
- Financial transaction details
- Links to properties and REITs

## Features Enabled

✅ **Geospatial Queries** - PostGIS support for map-based searches
✅ **JSON Storage** - Flexible nested data storage
✅ **Relationships** - Proper foreign key relationships
✅ **Type Safety** - Full TypeScript support
✅ **Admin APIs** - Complete CRUD operations
✅ **Data Seeding** - Sample data from your mockup files

## Next Steps

1. **Install dependencies**: `npm install`
2. **Set up database**: Follow steps 2-6 above
3. **Start development**: `npm run dev`
4. **Open Prisma Studio**: `npm run db:studio` to view your data

## Troubleshooting

### Common Issues

1. **Connection Error**: Check your DATABASE_URL format
2. **Permission Denied**: Ensure database user has proper permissions
3. **Schema Sync Issues**: Run `npm run db:push` to sync schema

### Getting Help

- [Prisma Documentation](https://www.prisma.io/docs)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [PostGIS Documentation](https://postgis.net/documentation/)

## Production Considerations

1. **Use connection pooling** for production
2. **Set up proper indexes** for performance
3. **Enable PostGIS extension** for geospatial features
4. **Configure backup strategy**
5. **Monitor database performance**
