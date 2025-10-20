# 🏢 Real Estate Mapping Application

A comprehensive Next.js application for visualizing and managing real estate properties with interactive maps, filtering capabilities, and detailed property information.

## ✨ Features

- **Interactive Map**: Google Maps integration with custom markers
- **Property Filtering**: Advanced filtering by type, price, year built, and more
- **Property Details**: Comprehensive property information with REIT data
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Database Integration**: PostgreSQL with Prisma ORM
- **Admin System**: Property management and data upload capabilities
- **Real-time Updates**: Dynamic marker animations and filtering

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- PostgreSQL 14+ (or Supabase account)
- Google Maps API key
- npm, yarn, pnpm, or bun

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd real-estate-map-search-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the project root:
   ```bash
   # Database Configuration
   DATABASE_URL="postgresql://username:password@localhost:5432/real_estate_db"
   
   # Google Maps API
   NEXT_PUBLIC_GOOGLE_MAPS_API_KEY=your_google_maps_api_key_here
   
   # Supabase (if using Supabase instead of local PostgreSQL)
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   ```

4. **Set up the database**
   ```bash
   # Generate Prisma client
   npm run db:generate
   
   # Push database schema
   npm run db:push
   
   # Seed the database with sample data
   npm run db:seed
   ```

5. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

6. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000) to see the application.

## 📋 Detailed Setup Guides

### 🗺️ Google Maps Setup
See [GOOGLE_MAPS_SETUP.md](./GOOGLE_MAPS_SETUP.md) for detailed instructions on:
- Getting a Google Maps API key
- Configuring map services
- Setting up billing and restrictions

### 🗄️ Database Setup
Choose one of the following options:

**Option 1: Local PostgreSQL**
See [DATABASE_SETUP.md](./DATABASE_SETUP.md) for:
- PostgreSQL installation
- Prisma configuration
- Database schema setup

**Option 2: Supabase (Recommended)**
See [SUPABASE_SETUP.md](./SUPABASE_SETUP.md) for:
- Supabase project creation
- Database connection
- Authentication setup

### 🔧 Admin System
See [ADMIN_SYSTEM_README.md](./ADMIN_SYSTEM_README.md) for:
- Admin panel features
- Data upload capabilities
- Property management tools

## 🛠️ Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Run ESLint

# Database
npm run db:generate  # Generate Prisma client
npm run db:push      # Push schema to database
npm run db:migrate   # Run database migrations
npm run db:studio    # Open Prisma Studio
npm run db:seed      # Seed database with sample data
```

## 🏗️ Project Structure

```
real-estate-mapping-app-frontend/
├── app/                          # Next.js app directory
│   ├── admin/                    # Admin panel pages
│   ├── api/                      # API routes
│   ├── components/               # React components
│   │   ├── admin/                # Admin-specific components
│   │   ├── basic/                # Reusable UI components
│   │   ├── charts/               # Chart components
│   │   ├── landing/               # Landing page components
│   │   ├── map/                   # Map-related components
│   │   └── reit/                  # REIT-specific components
│   ├── map/                      # Map page
│   ├── properties/               # Property detail pages
│   ├── reit-overview/            # REIT overview pages
│   └── transactions/             # Transaction pages
├── lib/                          # Utility libraries
│   ├── database.ts               # Database connection
│   ├── google-maps-config.ts     # Google Maps configuration
│   ├── map-types.ts              # TypeScript types
│   └── supabase.ts               # Supabase client
├── prisma/                       # Database schema and migrations
│   ├── schema.prisma             # Prisma schema
│   └── seed.ts                   # Database seeding script
└── public/                       # Static assets
    └── assets/                   # Images and icons
```

## 🎯 Key Features Explained

### Interactive Map
- **Custom Markers**: Animated property markers with type-based colors
- **Filtering**: Real-time marker updates based on applied filters
- **Info Windows**: Detailed property information on marker click
- **Auto-centering**: Map automatically centers on filtered results

### Property Management
- **Advanced Filtering**: Filter by property type, price range, year built, NRA, NOI yield
- **Search**: Text search across property names and REIT names
- **Detailed Views**: Comprehensive property information pages
- **REIT Integration**: Property-to-REIT relationships

### Admin System
- **Data Upload**: Excel file upload for bulk property data
- **Property Management**: Add, edit, and manage properties
- **Transaction Tracking**: Monitor property transactions
- **REIT Management**: Manage REIT information

## 🔧 Configuration

### Environment Variables

| Variable | Description | Required |
|----------|-------------|----------|
| `DATABASE_URL` | PostgreSQL connection string | Yes |
| `NEXT_PUBLIC_GOOGLE_MAPS_API_KEY` | Google Maps API key | Yes |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL | Optional |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anonymous key | Optional |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key | Optional |

### Google Maps API Requirements

Enable the following APIs in Google Cloud Console:
- Maps JavaScript API
- Places API
- Geocoding API (optional)

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy automatically

### Other Platforms

The application can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- DigitalOcean App Platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Troubleshooting

### Common Issues

**Map not loading**
- Verify Google Maps API key is correct
- Check API restrictions and billing
- Ensure required APIs are enabled

**Database connection errors**
- Verify DATABASE_URL format
- Check database server is running
- Run `npm run db:generate` after schema changes

**Build errors**
- Run `npm run lint` to check for code issues
- Ensure all environment variables are set
- Check TypeScript compilation with `npm run build`

### Getting Help

- Check the detailed setup guides in the project root
- Review the troubleshooting sections in each setup guide
- Open an issue on GitHub for bugs or feature requests

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs) - Learn about Next.js features
- [Prisma Documentation](https://www.prisma.io/docs) - Database ORM documentation
- [Google Maps Platform](https://developers.google.com/maps) - Maps API documentation
- [Supabase Documentation](https://supabase.com/docs) - Backend-as-a-Service platform
- [Tailwind CSS](https://tailwindcss.com/docs) - Utility-first CSS framework