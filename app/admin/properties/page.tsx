'use client';

import React, { useState, useEffect } from 'react';
import ExcelUpload from '@/app/components/admin/ExcelUpload';
import DataTable from '@/app/components/admin/DataTable';
import UploadConfirmationModal from '@/app/components/admin/UploadConfirmationModal';

// Property data structure based on mock data
interface PropertyData {
  id: string;
  name: string;
  type: string;
  location: {
    lat: number;
    lng: number;
    address: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
  };
  price: number;
  size: number;
  bedrooms: number;
  bathrooms: number;
  yearBuilt: number;
  description: string;
  features: string[];
  images: string[];
  status: string;
  listingDate: string;
  lastUpdated: string;
  owner: string;
  agent: string;
  contact: {
    phone: string;
    email: string;
  };
  financials: {
    pricePerSqft: number;
    taxes: number;
    hoa: number;
    insurance: number;
  };
  amenities: string[];
  nearby: {
    schools: string[];
    hospitals: string[];
    shopping: string[];
    transportation: string[];
  };
}

const PROPERTY_COLUMNS = [
  { key: 'name', label: 'Property Name', editable: true, type: 'text' as const },
  { key: 'type', label: 'Type', editable: true, type: 'select' as const, options: ['Office', 'Retail', 'Residential', 'Industrial', 'Warehouse', 'Mixed-Use'] },
  { key: 'location.address', label: 'Address', editable: true, type: 'text' as const },
  { key: 'location.city', label: 'City', editable: true, type: 'text' as const },
  { key: 'location.state', label: 'State', editable: true, type: 'text' as const },
  { key: 'location.country', label: 'Country', editable: true, type: 'text' as const },
  { key: 'location.zipCode', label: 'Zip Code', editable: true, type: 'text' as const },
  { key: 'price', label: 'Price', editable: true, type: 'number' as const },
  { key: 'size', label: 'Size (sq ft)', editable: true, type: 'number' as const },
  { key: 'bedrooms', label: 'Bedrooms', editable: true, type: 'number' as const },
  { key: 'bathrooms', label: 'Bathrooms', editable: true, type: 'number' as const },
  { key: 'yearBuilt', label: 'Year Built', editable: true, type: 'number' as const },
  { key: 'status', label: 'Status', editable: true, type: 'select' as const, options: ['Available', 'Sold', 'Pending', 'Off Market'] },
  { key: 'owner', label: 'Owner', editable: true, type: 'text' as const },
  { key: 'agent', label: 'Agent', editable: true, type: 'text' as const },
  { key: 'contact.phone', label: 'Phone', editable: true, type: 'text' as const },
  { key: 'contact.email', label: 'Email', editable: true, type: 'text' as const },
  { key: 'financials.pricePerSqft', label: 'Price/Sqft', editable: true, type: 'number' as const },
  { key: 'financials.taxes', label: 'Taxes', editable: true, type: 'number' as const },
  { key: 'financials.hoa', label: 'HOA', editable: true, type: 'number' as const },
  { key: 'financials.insurance', label: 'Insurance', editable: true, type: 'number' as const },
  { key: 'listingDate', label: 'Listing Date', editable: true, type: 'date' as const },
  { key: 'lastUpdated', label: 'Last Updated', editable: true, type: 'date' as const }
];

export default function PropertiesAdminPage() {
  const [propertyData, setPropertyData] = useState<PropertyData[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [pendingData, setPendingData] = useState<PropertyData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch existing data on page load
  useEffect(() => {
    const fetchExistingData = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('/api/admin/properties');
        
        if (response.ok) {
          const result = await response.json();
          if (result.data && Array.isArray(result.data)) {
            setPropertyData(result.data);
            setSuccess(null);
            setError(null);
          } else {
            setPropertyData([]);
            setError(null);
            setSuccess(null);
          }
        } else {
          setError('Failed to fetch existing property data');
          setPropertyData([]);
        }
      } catch (err) {
        console.error('Error fetching property data:', err);
        setError('Failed to fetch existing property data');
        setPropertyData([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchExistingData();
  }, []);

  const handleDataParsed = (data: Record<string, unknown>[]) => {
    try {
      // Helper function to parse monetary values as integers (handles Bn suffix correctly)
      const parseMonetaryValue = (value: unknown): number => {
        const strValue = String(value || '0');
        
        // Remove any non-numeric characters except decimal point and handle Bn suffix
        const cleanValue = strValue.replace(/[^\d.-]/g, '');
        const parsed = parseFloat(cleanValue);
        
        // Return as integer (round to nearest whole number)
        return isNaN(parsed) ? 0 : Math.round(parsed);
      };

      // Convert parsed data to PropertyData format
      const formattedData: PropertyData[] = data.map((row, index) => ({
        id: String(row.id || `property-${index + 1}`),
        name: String(row.name || ''),
        type: String(row.type || 'Office') as PropertyData['type'],
        location: {
          lat: parseFloat(String(row.lat)) || 0,
          lng: parseFloat(String(row.lng)) || 0,
          address: String(row.address || ''),
          city: String(row.city || ''),
          state: String(row.state || ''),
          country: String(row.country || ''),
          zipCode: String(row.zipCode || '')
        },
        price: parseMonetaryValue(row.price),
        size: parseMonetaryValue(row.size),
        bedrooms: parseInt(String(row.bedrooms)) || 0,
        bathrooms: parseInt(String(row.bathrooms)) || 0,
        yearBuilt: parseInt(String(row.yearBuilt)) || 0,
        description: String(row.description || ''),
        features: Array.isArray(row.features) ? row.features as string[] : (row.features ? String(row.features).split(',') : []),
        images: Array.isArray(row.images) ? row.images as string[] : (row.images ? String(row.images).split(',') : []),
        status: String(row.status || 'Available'),
        listingDate: String(row.listingDate || new Date().toISOString().split('T')[0]),
        lastUpdated: String(row.lastUpdated || new Date().toISOString().split('T')[0]),
        owner: String(row.owner || ''),
        agent: String(row.agent || ''),
        contact: {
          phone: String(row.phone || ''),
          email: String(row.email || '')
        },
        financials: {
          pricePerSqft: parseMonetaryValue(row.pricePerSqft),
          taxes: parseMonetaryValue(row.taxes),
          hoa: parseMonetaryValue(row.hoa),
          insurance: parseMonetaryValue(row.insurance)
        },
        amenities: Array.isArray(row.amenities) ? row.amenities as string[] : (row.amenities ? String(row.amenities).split(',') : []),
        nearby: {
          schools: Array.isArray(row.schools) ? row.schools as string[] : (row.schools ? String(row.schools).split(',') : []),
          hospitals: Array.isArray(row.hospitals) ? row.hospitals as string[] : (row.hospitals ? String(row.hospitals).split(',') : []),
          shopping: Array.isArray(row.shopping) ? row.shopping as string[] : (row.shopping ? String(row.shopping).split(',') : []),
          transportation: Array.isArray(row.transportation) ? row.transportation as string[] : (row.transportation ? String(row.transportation).split(',') : [])
        }
      }));

      // Store pending data and show modal
      setPendingData(formattedData);
      setShowUploadModal(true);
      setError(null);
    } catch (err) {
      setError('Error processing data. Please check the Excel file format.');
      console.error('Data processing error:', err);
    }
  };

  const handleError = (errorMessage: string) => {
    setError(errorMessage);
    setSuccess(null);
  };

  const handleEdit = (index: number, field: string, value: string | number) => {
    const newData = [...propertyData];
    const property = { ...newData[index] };
    
    // Handle nested field updates
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      if (parent === 'location' || parent === 'contact' || parent === 'financials' || parent === 'nearby') {
        (property as Record<string, unknown>)[parent] = { 
          ...(property as Record<string, unknown>)[parent] as Record<string, unknown>, 
          [child]: value 
        };
      }
    } else {
      (property as Record<string, unknown>)[field] = value;
    }
    
    newData[index] = property;
    setPropertyData(newData);
    setHasChanges(true);
  };

  const handleDelete = async (index: number) => {
    const itemToDelete = propertyData[index];
    
    if (!itemToDelete) {
      setError('Item not found for deletion');
      return;
    }

    try {
      // Delete from database immediately
      const response = await fetch('/api/admin/properties', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id: itemToDelete.id }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to delete property record');
      }

      // Remove from local state after successful database deletion
      const newData = propertyData.filter((_, i) => i !== index);
      setPropertyData(newData);
      
      // Show success message
      setSuccess(`Property record "${itemToDelete.name}" deleted successfully from database`);
      setError(null);
      
      // Reset editing state since we've made a change
      setHasChanges(true);
      
    } catch (err) {
      console.error('Error deleting property record:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete property record');
      setSuccess(null);
    }
  };

  const handleSave = async () => {
    if (propertyData.length === 0) {
      setError('No data to save. Please upload an Excel file first.');
      return;
    }

    setIsSaving(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch('/api/admin/properties', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(propertyData),
      });

      const result = await response.json();

      if (!response.ok) {
        // Handle different types of errors
        let errorMessage = 'Failed to save property data';
        
        if (result.error) {
          errorMessage = result.error;
        }
        
        // Add additional context for common database errors
        if (result.details) {
          errorMessage += `\n\nDetails: ${result.details}`;
        }
        
        if (result.code) {
          errorMessage += `\n\nError Code: ${result.code}`;
        }

        throw new Error(errorMessage);
      }

      setHasChanges(false);
      setSuccess(`Property data saved successfully! ${result.count} records saved to database.`);
      setError(null);
    } catch (err) {
      console.error('Error saving property data:', err);
      
      let errorMessage = 'Failed to save property data to database';
      
      if (err instanceof Error) {
        errorMessage = err.message;
      }
      
      // Add timestamp for debugging
      errorMessage += `\n\nTimestamp: ${new Date().toLocaleString()}`;
      
      setError(errorMessage);
      setSuccess(null);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setIsEditing(false);
    setHasChanges(false);
    setError(null);
    setSuccess(null);
  };

  const handleModalConfirm = (action: 'append' | 'replace') => {
    if (action === 'replace') {
      setPropertyData(pendingData);
      setSuccess(`Successfully imported ${pendingData.length} property records (replaced existing data)`);
    } else {
      setPropertyData([...propertyData, ...pendingData]);
      setSuccess(`Successfully imported ${pendingData.length} property records (appended to existing data)`);
    }
    
    setShowUploadModal(false);
    setPendingData([]);
    setError(null);
  };

  const handleModalClose = () => {
    setShowUploadModal(false);
    setPendingData([]);
    setError(null);
  };

  return (
    <div className="max-w-7xl space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-slate-50 to-emerald-50 rounded-xl p-8 border border-slate-200">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-emerald-600 rounded-xl flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Properties Data Management</h1>
            <p className="text-slate-600 mt-1">Upload and manage property listings and location data</p>
          </div>
        </div>
      </div>

      {/* Upload Section */}
      <div className="bg-white rounded-xl border border-slate-200 p-8">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-8 h-8 bg-emerald-100 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
          </div>
          <h2 className="text-xl font-semibold text-slate-900">Upload Excel File</h2>
        </div>
        
        <ExcelUpload
          onDataParsed={handleDataParsed}
          onError={handleError}
          acceptedFileTypes=".xlsx,.xls"
          maxFileSize={10}
        />
        
        {/* Expected Format Info */}
        <div className="mt-6 p-6 bg-gradient-to-br from-emerald-50 to-teal-50 border border-emerald-200 rounded-lg">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-6 h-6 bg-emerald-100 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-900">Expected Excel Format</h3>
          </div>
          <div className="bg-white rounded-lg p-4 border border-emerald-200">
            <p className="text-slate-700 leading-relaxed">
              Your Excel file should contain columns for: <span className="font-semibold text-emerald-900">name, type, lat, lng, address, city, state, country, 
              zipCode, price, size, bedrooms, bathrooms, yearBuilt, status, owner, agent, phone, email, 
              pricePerSqft, taxes, hoa, insurance, listingDate, lastUpdated, description, features, amenities, 
              schools, hospitals, shopping, transportation</span>
            </p>
          </div>
        </div>
      </div>

      {/* Error/Success Messages */}
      {error && (
        <div className="bg-red-50 border border-red-200 rounded-xl p-6">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-red-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-4 h-4 text-red-600" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-red-900 mb-1">Error</h4>
              <p className="text-red-800">{error}</p>
            </div>
          </div>
        </div>
      )}

      {success && (
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-6">
          <div className="flex items-start space-x-3">
            <div className="w-6 h-6 bg-emerald-100 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-4 h-4 text-emerald-600" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
            </div>
            <div>
              <h4 className="text-lg font-semibold text-emerald-900 mb-1">Success</h4>
              <p className="text-emerald-800">{success}</p>
            </div>
          </div>
        </div>
      )}

      {/* Data Table */}
      {propertyData.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 p-8">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-slate-900">Properties Data</h2>
          </div>
          <DataTable
            data={propertyData}
            columns={PROPERTY_COLUMNS}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onSave={handleSave}
            onCancel={handleCancel}
            isEditing={isEditing}
            hasChanges={hasChanges}
            setIsEditing={setIsEditing}
            itemsPerPage={10}
            isSaving={isSaving}
            stickyColumns={3}
          />
        </div>
      )}
    </div>
  );
}
