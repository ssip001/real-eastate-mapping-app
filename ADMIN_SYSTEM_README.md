# Admin Data Management System

This document describes the admin system for managing real estate data in the application.

## Overview

The admin system allows administrators to upload Excel files containing real estate data and manage it through a web interface. The system replaces mock data with real data from Excel uploads.

## Features

### 1. Data Types Supported
- **REIT Data**: Real Estate Investment Trust information and performance metrics
- **Properties Data**: Property listings with location, pricing, and details
- **Transactions Data**: Transaction records and financial information

### 2. Admin Pages
- `/admin` - Dashboard with overview and navigation
- `/admin/reit` - REIT data management
- `/admin/properties` - Properties data management  
- `/admin/transactions` - Transactions data management

### 3. Key Features
- **Excel Upload**: Drag-and-drop or click to upload Excel files (.xlsx, .xls)
- **Data Preview**: View imported data in table format
- **Inline Editing**: Click cells to edit data directly
- **Data Validation**: Type checking and format validation
- **Bulk Operations**: Save all changes at once
- **Delete Records**: Remove individual records
- **Error Handling**: Clear error messages and validation

## Excel File Format

### REIT Data Columns
```
name, symbol, type, marketCap, price, change, changePercent, dividendYield, peRatio, 
sector, region, riskLevel, properties, occupancyRate, averageRent, totalReturn, 
description, website, headquarters, ceo, employees, revenue, netIncome, assets, 
liabilities, equity, founded, lastUpdated
```

### Properties Data Columns
```
name, type, lat, lng, address, city, state, country, zipCode, price, size, bedrooms, 
bathrooms, yearBuilt, status, owner, agent, phone, email, pricePerSqft, taxes, 
hoa, insurance, listingDate, lastUpdated, description, features, amenities, 
schools, hospitals, shopping, transportation
```

### Transactions Data Columns
```
propertyName, propertyType, propertyLocation, buyer, seller, transactionType, 
price, pricePerSqft, size, transactionDate, closingDate, status, agent, broker, 
commission, fees, taxes, netProceeds, loanAmount, downPayment, interestRate, 
loanType, lender, inspectionDate, inspector, inspectionPassed, appraisalValue, 
appraiser, appraisalDate, titleCompany, policyNumber, notes, lastUpdated
```

## Usage Instructions

### 1. Access Admin Panel
Navigate to `/admin` to access the admin dashboard.

### 2. Upload Data
1. Go to the desired data management page (REIT, Properties, or Transactions)
2. Click "Upload Excel File" or drag and drop your Excel file
3. Wait for the file to be processed
4. Review the imported data in the table

### 3. Edit Data
1. Click "Edit Data" to enable editing mode
2. Click on any cell to edit its value
3. Use dropdown menus for select fields
4. Press Enter to save changes or Escape to cancel
5. Click "Save Changes" to save all modifications

### 4. Delete Records
1. Enable editing mode
2. Click "Delete" next to any record you want to remove
3. Save changes to confirm deletions

### 5. Save to Database
1. After reviewing and editing data
2. Click "Save Changes" to store data in the database
3. Data will be available to customer-facing pages

## API Endpoints

### Admin Endpoints (for data management)
- `POST /api/admin/reit` - Save REIT data
- `GET /api/admin/reit` - Get REIT data
- `PUT /api/admin/reit` - Update REIT record
- `DELETE /api/admin/reit` - Delete REIT record

- `POST /api/admin/properties` - Save properties data
- `GET /api/admin/properties` - Get properties data
- `PUT /api/admin/properties` - Update property record
- `DELETE /api/admin/properties` - Delete property record

- `POST /api/admin/transactions` - Save transactions data
- `GET /api/admin/transactions` - Get transactions data
- `PUT /api/admin/transactions` - Update transaction record
- `DELETE /api/admin/transactions` - Delete transaction record

### Customer Endpoints (for public pages)
- `GET /api/data/reit` - Get REIT data for customer pages
- `GET /api/data/properties` - Get properties data for customer pages
- `GET /api/data/transactions` - Get transactions data for customer pages

## Data Flow

1. **Admin Upload**: Admin uploads Excel file through admin interface
2. **Data Processing**: Excel file is parsed and converted to application format
3. **Data Preview**: Data is displayed in editable table
4. **Data Editing**: Admin can edit, add, or delete records
5. **Data Saving**: Data is saved to database via API
6. **Customer Access**: Customer pages fetch data from database via API

## Technical Implementation

### Frontend Components
- `ExcelUpload.tsx` - Handles Excel file upload and parsing
- `DataTable.tsx` - Displays and edits data in table format
- Admin pages for each data type

### Backend API
- RESTful API endpoints for CRUD operations
- Data validation and error handling
- Mock database implementation (replace with real database)

### Dependencies
- `xlsx` - Excel file parsing library
- Next.js API routes for backend functionality
- React hooks for state management

## Security Considerations

- Add authentication/authorization for admin access
- Validate file uploads for security
- Sanitize user input
- Implement rate limiting for API endpoints
- Use HTTPS in production

## Future Enhancements

- Real database integration (PostgreSQL, MongoDB, etc.)
- User authentication and role-based access
- Data export functionality
- Bulk data operations
- Data validation rules
- Audit logging
- Data backup and recovery
- Real-time data synchronization















