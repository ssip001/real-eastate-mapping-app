# Supabase Database Setup Guide

This guide will help you connect your Supabase database to this Next.js project.

## Prerequisites

- A Supabase project created at [supabase.com](https://supabase.com)
- Your Supabase project credentials

## Step 1: Get Your Supabase Credentials

1. Go to your Supabase project dashboard
2. Navigate to **Settings** → **API**
3. Copy the following values:
   - **Project URL** (looks like: `https://your-project-ref.supabase.co`)
   - **anon public** key
   - **service_role** key (keep this secret!)

4. Navigate to **Settings** → **Database**
5. Copy the **Connection string** under "Connection pooling" or "Direct connection"
   - It should look like: `postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres`

## Step 2: Configure Environment Variables

Create a `.env.local` file in your project root with the following variables:

```env
# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

# Database Configuration (Supabase PostgreSQL)
DATABASE_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres
DIRECT_URL=postgresql://postgres:[YOUR-PASSWORD]@db.[YOUR-PROJECT-REF].supabase.co:5432/postgres

# Optional: For direct Supabase client usage
SUPABASE_URL=https://your-project-ref.supabase.co
SUPABASE_ANON_KEY=your_anon_key_here
```

**Important Notes:**
- Replace `[YOUR-PASSWORD]` with your actual database password
- Replace `[YOUR-PROJECT-REF]` with your actual project reference
- Never commit the `.env.local` file to version control

## Step 3: Install Dependencies and Generate Prisma Client

Run the following commands in your terminal:

```bash
# Install dependencies (if not already done)
npm install

# Generate Prisma client
npm run db:generate

# Push your schema to Supabase database
npm run db:push
```

## Step 4: Seed Your Database (Optional)

If you want to populate your database with sample data:

```bash
npm run db:seed
```

## Step 5: Test Your Connection

1. Start your development server:
   ```bash
   npm run dev
   ```

2. Visit `http://localhost:3000/api/test-db` to test your database connection

3. You should see a success message if everything is configured correctly.

## Available Database Utilities

The project now includes:

- **Prisma Client**: For complex queries and relations (`lib/database.ts`)
- **Supabase Client**: For real-time features and auth (`lib/supabase.ts`)
- **Database Utils**: Combined utilities (`lib/database-utils.ts`)

### Usage Examples

```typescript
// Using Prisma (recommended for most operations)
import { prisma } from '@/lib/database'

const properties = await prisma.property.findMany()

// Using Supabase (for real-time features)
import { supabase } from '@/lib/supabase'

const { data, error } = await supabase
  .from('properties')
  .select('*')

// Using Database Utils (combined approach)
import { DatabaseUtils } from '@/lib/database-utils'

await DatabaseUtils.testConnection()
```

## Troubleshooting

### Common Issues

1. **Connection Refused**: Check your `DATABASE_URL` and ensure your Supabase project is active
2. **Authentication Failed**: Verify your database password in the connection string
3. **Schema Errors**: Run `npm run db:push` to sync your Prisma schema with Supabase
4. **Environment Variables**: Ensure `.env.local` is in your project root and variables are correctly named

### Getting Help

- Check the [Supabase Documentation](https://supabase.com/docs)
- Review the [Prisma Documentation](https://www.prisma.io/docs)
- Test your connection at `/api/test-db` endpoint

## Next Steps

Once your database is connected:

1. Your existing API routes will work with the Supabase database
2. You can use Supabase's real-time features for live updates
3. Consider implementing Row Level Security (RLS) policies in Supabase
4. Set up database backups and monitoring in your Supabase dashboard

