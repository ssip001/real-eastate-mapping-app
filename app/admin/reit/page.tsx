'use client';

import React, { useState, useEffect } from 'react';
import ExcelUpload from '@/app/components/admin/ExcelUpload';
import DataTable from '@/app/components/admin/DataTable';
import UploadConfirmationModal from '@/app/components/admin/UploadConfirmationModal';

// REIT data structure based on your Excel format
interface REITData {
  id: string;
  name: string;
  type: string;
  marketCap: string;
  dividendYield: string;
  jrnId: number;
  tseId: string;
  ipoDate: string;
  fiscalPeriod: string;
  creditRating: string;
  purchasePrice: string;
  bookValue: string;
  appraisalValue: string;
  appraisalVsBv: number;
  navRatio: number;
  noiYield: string;
  numAssets: number;
  buildingAge: number;
  occupancy: number;
}

const REIT_COLUMNS = [
  { key: 'jrnId', label: 'JRN ID', editable: true, type: 'number' as const },
  { key: 'tseId', label: 'TSE ID', editable: true, type: 'number' as const },
  { key: 'name', label: 'REIT Name (English)', editable: true, type: 'text' as const },
  { key: 'type', label: 'Type', editable: true, type: 'select' as const, options: ['Retail', 'Diversified', 'Logistics', 'Residential', 'Hotel', 'Office', 'Healthcare'] },
  { key: 'ipoDate', label: 'IPO Date', editable: true, type: 'date' as const },
  { key: 'fiscalPeriod', label: 'Fiscal Period', editable: true, type: 'text' as const },
  { key: 'creditRating', label: 'Credit Rating', editable: true, type: 'text' as const },
  { key: 'marketCap', label: 'Market Cap (Bn)', editable: true, type: 'number' as const },
  { key: 'purchasePrice', label: 'Purchase Price (Bn)', editable: true, type: 'number' as const },
  { key: 'bookValue', label: 'Book Value (Bn)', editable: true, type: 'number' as const },
  { key: 'appraisalValue', label: 'Appraisal Value (Bn)', editable: true, type: 'number' as const },
  { key: 'appraisalVsBv', label: 'Appraisal vs BV (%)', editable: true, type: 'number' as const },
  { key: 'navRatio', label: 'NAV Ratio', editable: true, type: 'number' as const },
  { key: 'dividendYield', label: 'Dividend Yield (%)', editable: true, type: 'number' as const },
  { key: 'noiYield', label: 'NOI Yield (%)', editable: true, type: 'number' as const },
  { key: 'numAssets', label: '# of Assets', editable: true, type: 'number' as const },
  { key: 'buildingAge', label: 'Building Age (Yr)', editable: true, type: 'number' as const },
  { key: 'occupancy', label: 'Occupancy (%)', editable: true, type: 'number' as const }
];

export default function REITAdminPage() {
  const [reitData, setReitData] = useState<REITData[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [pendingData, setPendingData] = useState<REITData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Debug: Track reitData changes
  useEffect(() => {
    console.log('reitData changed:', {
      length: reitData.length,
      firstItem: reitData[0] || null,
      isLoading,
      hasChanges
    });
  }, [reitData, isLoading, hasChanges]);

  // Fetch existing data on page load
  useEffect(() => {
    const fetchExistingData = async () => {
      try {
        setIsLoading(true);
        console.log('Fetching existing REIT data...');
        
        const response = await fetch('/api/admin/reit');
        console.log('API response status:', response.status);
        
        if (response.ok) {
          const result = await response.json();
          console.log('API response data:', result);
          
          if (result.data && Array.isArray(result.data)) {
            setReitData(result.data);
            setSuccess(`Loaded ${result.data.length} REIT records from database`);
            setError(null);
            console.log('Successfully loaded REIT data:', result.data.length, 'records');
          } else {
            setReitData([]);
            setError(null);
            setSuccess('No existing REIT data found. Upload an Excel file to get started.');
            console.log('No data found in response');
          }
        } else {
          const errorResult = await response.json().catch(() => ({}));
          console.error('API error response:', errorResult);
          setError(`Failed to fetch existing REIT data: ${errorResult.error || 'Unknown error'}`);
          setReitData([]);
        }
      } catch (err) {
        console.error('Error fetching REIT data:', err);
        setError(`Failed to fetch existing REIT data: ${err instanceof Error ? err.message : 'Network error'}`);
        setReitData([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchExistingData();
  }, []);

  const handleDataParsed = (data: Record<string, unknown>[]) => {
    try {
      console.log('Raw parsed data:', data); // Debug log
      console.log('Data length:', data.length); // Debug log
      if (data.length > 0) {
        console.log('First row keys:', Object.keys(data[0] || {})); // Debug log
        console.log('First row sample:', data[0]); // Debug log
      }
      
      // Helper function to find column by various possible names
      const findColumn = (row: Record<string, unknown>, possibleNames: string[]) => {
        for (const name of possibleNames) {
          if (row[name] !== undefined) {
            return row[name];
          }
        }
        return '';
      };

      // Helper function to parse monetary values as integers (handles Bn suffix correctly)
      const parseMonetaryValue = (value: unknown): number => {
        const strValue = String(value || '0');
        
        // Remove any non-numeric characters except decimal point and handle Bn suffix
        const cleanValue = strValue.replace(/[^\d.-]/g, '');
        const parsed = parseFloat(cleanValue);
        
        // Return as integer (round to nearest whole number)
        return isNaN(parsed) ? 0 : Math.round(parsed);
      };

      // Helper function to parse percentage values as floats
      const parsePercentageValue = (value: unknown): number => {
        const strValue = String(value || '0');
        
        // Remove % symbol and parse
        const cleanValue = strValue.replace(/[^\d.-]/g, '');
        const parsed = parseFloat(cleanValue);
        
        return isNaN(parsed) ? 0 : parsed;
      };
      
      // Convert parsed data to REITData format based on your Excel structure
      const formattedData: REITData[] = data.map((row, index) => {
        console.log(`Processing row ${index}:`, row); // Debug log
        
        // Parse monetary values correctly
        const marketCapValue = parseMonetaryValue(findColumn(row, ['Market Cap.', 'Market Cap', 'marketCap', 'market_cap']));
        const purchasePriceValue = parseMonetaryValue(findColumn(row, ['Purchase Price', 'Purchase_Price', 'purchasePrice']));
        const bookValueValue = parseMonetaryValue(findColumn(row, ['Book Value (BV)', 'Book Value', 'Book_Value', 'bookValue']));
        const appraisalValueValue = parseMonetaryValue(findColumn(row, ['Appraisal Value', 'Appraisal_Value', 'appraisalValue']));
        
        // Parse percentage values correctly
        const dividendYieldValue = parsePercentageValue(findColumn(row, ['Dividend Yield', 'Dividend Yield (%)', 'dividendYield']));
        const appraisalVsBvValue = parsePercentageValue(findColumn(row, ['Appraisal vs BV', 'Appraisal_vs_BV', 'appraisalVsBv']));
        const navRatioValue = parseMonetaryValue(findColumn(row, ['NAV Ratio', 'NAV_Ratio', 'navRatio']));
        const noiYieldValue = parsePercentageValue(findColumn(row, ['NOI Yield', 'NOI_Yield', 'noiYield']));
        const occupancyValue = parsePercentageValue(findColumn(row, ['Occupancy', 'occupancy']));
        
        return {
          id: String(row.id || `reit-${index + 1}`),
          name: String(findColumn(row, ['REIT Name (English)', 'REIT Name', 'Name', 'name']) || ''),
          type: String(findColumn(row, ['Type', 'type']) || 'Office'),
          marketCap: marketCapValue.toString(),
          dividendYield: dividendYieldValue.toString(),
          jrnId: parseInt(String(findColumn(row, ['JRN ID', 'JRN_ID', 'jrnId']) || (index + 1).toString())) || index + 1,
          tseId: String(findColumn(row, ['TSE ID', 'TSE_ID', 'tseId']) || '0'),
          ipoDate: String(findColumn(row, ['IPO Date', 'IPO_Date', 'ipoDate']) || ''),
          fiscalPeriod: String(findColumn(row, ['Fiscal Period', 'Fiscal_Period', 'fiscalPeriod']) || ''),
          creditRating: String(findColumn(row, ['Credit Rating', 'Credit_Rating', 'creditRating']) || ''),
          purchasePrice: purchasePriceValue.toString(),
          bookValue: bookValueValue.toString(),
          appraisalValue: appraisalValueValue.toString(),
          appraisalVsBv: appraisalVsBvValue,
          navRatio: navRatioValue,
          noiYield: noiYieldValue.toString(),
          numAssets: parseInt(String(findColumn(row, ['# of Assets', 'Num_Assets', 'numAssets']) || '0')) || 0,
          buildingAge: parseInt(String(findColumn(row, ['Building Age', 'Building_Age', 'buildingAge']) || '0')) || 0,
          occupancy: occupancyValue
        };
      });

      console.log('Formatted data sample:', formattedData.slice(0, 3)); // Debug log
      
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
    const newData = [...reitData];
    newData[index] = { ...newData[index], [field]: value };
    setReitData(newData);
    setHasChanges(true);
  };

  const handleDelete = async (index: number) => {
    const itemToDelete = reitData[index];
    
    if (!itemToDelete) {
      setError('Item not found for deletion');
      return;
    }

    try {
      console.log('Attempting to delete REIT with ID:', itemToDelete.id, 'Name:', itemToDelete.name);
      
      // Delete from database immediately
      const response = await fetch('/api/admin/reit', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id: itemToDelete.id }),
      });

      const result = await response.json();

      if (!response.ok) {
        console.error('Delete API error:', result);
        throw new Error(result.error || 'Failed to delete REIT record');
      }

      // Remove from local state after successful database deletion
      const newData = reitData.filter((_, i) => i !== index);
      setReitData(newData);
      
      // Show success message
      setSuccess(`REIT record "${itemToDelete.name}" deleted successfully from database`);
      setError(null);
      
      // Reset editing state since we've made a change
      setHasChanges(true);
      
    } catch (err) {
      console.error('Error deleting REIT record:', err);
      let errorMessage = 'Failed to delete REIT record';
      
      if (err instanceof Error) {
        errorMessage = err.message;
      }
      
      // Add debugging information
      errorMessage += `\n\nDebug Info:`;
      errorMessage += `\n- Record ID: ${itemToDelete.id}`;
      errorMessage += `\n- Record Name: ${itemToDelete.name}`;
      errorMessage += `\n- Record JRN ID: ${itemToDelete.jrnId}`;
      
      setError(errorMessage);
      setSuccess(null);
    }
  };

  const handleSave = async () => {
    if (reitData.length === 0) {
      setError('No data to save. Please upload an Excel file first.');
      return;
    }

    setIsSaving(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch('/api/admin/reit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(reitData),
      });

      const result = await response.json();

      if (!response.ok) {
        // Handle different types of errors
        let errorMessage = 'Failed to save REIT data';
        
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

        // Handle specific Prisma errors
        if (result.message && result.message.includes('Unique constraint failed')) {
          errorMessage += '\n\n⚠️ Duplicate Data Detected: Some records have duplicate JRN ID or TSE ID values. Please ensure all IDs are unique.';
        }

        throw new Error(errorMessage);
      }

      setHasChanges(false);
      setIsEditing(false);
      setSuccess(`REIT data saved successfully! ${result.count} records saved to database.`);
      setError(null);
    } catch (err) {
      console.error('Error saving REIT data:', err);
      
      let errorMessage = 'Failed to save REIT data to database';
      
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
    console.log('Modal confirm called with action:', action);
    console.log('Pending data length:', pendingData.length);
    console.log('Current reitData length:', reitData.length);
    
    if (action === 'replace') {
      console.log('Setting reitData to pendingData (replace)');
      setReitData(pendingData);
      setSuccess(`Successfully imported ${pendingData.length} REIT records (replaced existing data)`);
    } else {
      console.log('Appending pendingData to reitData');
      const newData = [...reitData, ...pendingData];
      console.log('New data length will be:', newData.length);
      setReitData(newData);
      setSuccess(`Successfully imported ${pendingData.length} REIT records (appended to existing data)`);
    }
    
    // Set hasChanges to true so Save button becomes enabled
    setHasChanges(true);
    console.log('Set hasChanges to true');
    
    setShowUploadModal(false);
    setPendingData([]);
    setError(null);
    
    console.log('Modal confirmation completed');
  };

  const handleModalClose = () => {
    setShowUploadModal(false);
    setPendingData([]);
    setError(null);
  };

  return (
    <div className="max-w-7xl space-y-8">
      {/* Header Section */}
      <div className="bg-gradient-to-r from-slate-50 to-blue-50 rounded-xl p-8 border border-slate-200">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-blue-600 rounded-xl flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">REIT Data Management</h1>
            <p className="text-slate-600 mt-1">Upload and manage REIT information and performance data</p>
          </div>
        </div>
      </div>

      {/* Upload Section */}
      <div className="bg-white rounded-xl border border-slate-200 p-8">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
        <div className="mt-6 p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200 rounded-lg">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-6 h-6 bg-blue-100 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-900">Expected Excel Format</h3>
          </div>
          <div className="bg-white rounded-lg p-4 border border-blue-200">
            <p className="text-slate-700 leading-relaxed">
              Your Excel file should contain columns for: <span className="font-semibold text-blue-900">JRN ID, TSE ID, REIT Name (English), Type, 
              IPO Date, Fiscal Period, Credit Rating, Market Cap., Purchase Price, Book Value (BV), 
              Appraisal Value, Appraisal vs BV, NAV Ratio, Dividend Yield, NOI Yield, # of Assets, 
              Building Age, Occupancy</span>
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
      <div className="bg-white rounded-xl border border-slate-200 p-8">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-slate-900">REIT Data</h2>
            {isLoading && (
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-600"></div>
                <span>Loading...</span>
              </div>
            )}
          </div>
          
          <button
            onClick={() => {
              setIsLoading(true);
              fetch('/api/admin/reit')
                .then(response => response.json())
                .then(result => {
                  if (result.data && Array.isArray(result.data)) {
                    setReitData(result.data);
                    setSuccess(`Refreshed: ${result.data.length} REIT records loaded`);
                    setError(null);
                  } else {
                    setReitData([]);
                    setSuccess('No data found');
                  }
                })
                .catch(err => {
                  console.error('Refresh error:', err);
                  setError('Failed to refresh data');
                })
                .finally(() => setIsLoading(false));
            }}
            disabled={isLoading}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
            <span>Refresh</span>
          </button>
        </div>
        
        {isLoading ? (
          <div className="text-center py-8 text-gray-500">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-4"></div>
            Loading REIT data from database...
          </div>
        ) : (
          <DataTable
            data={reitData}
            columns={REIT_COLUMNS}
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
        )}
      </div>

      {/* Upload Confirmation Modal */}
      <UploadConfirmationModal
        isOpen={showUploadModal}
        onClose={handleModalClose}
        onConfirm={handleModalConfirm}
        dataCount={pendingData.length}
        currentDataCount={reitData.length}
        dataType="REIT"
      />
    </div>
  );
}
