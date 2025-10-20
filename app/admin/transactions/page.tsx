'use client';

import React, { useState, useEffect } from 'react';
import ExcelUpload from '@/app/components/admin/ExcelUpload';
import DataTable from '@/app/components/admin/DataTable';
import UploadConfirmationModal from '@/app/components/admin/UploadConfirmationModal';

// Transaction data structure based on mock data
interface TransactionData {
  id: string;
  propertyId: string;
  propertyName: string;
  propertyType: string;
  propertyLocation: string;
  buyer: string;
  seller: string;
  transactionType: string;
  price: number;
  pricePerSqft: number;
  size: number;
  transactionDate: string;
  closingDate: string;
  status: string;
  agent: string;
  broker: string;
  commission: number;
  fees: number;
  taxes: number;
  netProceeds: number;
  financing: {
    loanAmount: number;
    downPayment: number;
    interestRate: number;
    loanType: string;
    lender: string;
  };
  inspection: {
    date: string;
    inspector: string;
    issues: string[];
    passed: boolean;
  };
  appraisal: {
    value: number;
    appraiser: string;
    date: string;
  };
  title: {
    company: string;
    policyNumber: string;
    issues: string[];
  };
  contingencies: string[];
  notes: string;
  documents: string[];
  lastUpdated: string;
}

const TRANSACTION_COLUMNS = [
  { key: 'propertyName', label: 'Property Name', editable: true, type: 'text' as const },
  { key: 'propertyType', label: 'Property Type', editable: true, type: 'select' as const, options: ['Office', 'Retail', 'Residential', 'Industrial', 'Warehouse', 'Mixed-Use'] },
  { key: 'propertyLocation', label: 'Location', editable: true, type: 'text' as const },
  { key: 'buyer', label: 'Buyer', editable: true, type: 'text' as const },
  { key: 'seller', label: 'Seller', editable: true, type: 'text' as const },
  { key: 'transactionType', label: 'Transaction Type', editable: true, type: 'select' as const, options: ['Sale', 'Lease', 'Purchase', 'Refinance', 'Exchange'] },
  { key: 'price', label: 'Price', editable: true, type: 'number' as const },
  { key: 'pricePerSqft', label: 'Price/Sqft', editable: true, type: 'number' as const },
  { key: 'size', label: 'Size (sq ft)', editable: true, type: 'number' as const },
  { key: 'transactionDate', label: 'Transaction Date', editable: true, type: 'date' as const },
  { key: 'closingDate', label: 'Closing Date', editable: true, type: 'date' as const },
  { key: 'status', label: 'Status', editable: true, type: 'select' as const, options: ['Pending', 'Under Contract', 'Closed', 'Cancelled', 'Expired'] },
  { key: 'agent', label: 'Agent', editable: true, type: 'text' as const },
  { key: 'broker', label: 'Broker', editable: true, type: 'text' as const },
  { key: 'commission', label: 'Commission', editable: true, type: 'number' as const },
  { key: 'fees', label: 'Fees', editable: true, type: 'number' as const },
  { key: 'taxes', label: 'Taxes', editable: true, type: 'number' as const },
  { key: 'netProceeds', label: 'Net Proceeds', editable: true, type: 'number' as const },
  { key: 'financing.loanAmount', label: 'Loan Amount', editable: true, type: 'number' as const },
  { key: 'financing.downPayment', label: 'Down Payment', editable: true, type: 'number' as const },
  { key: 'financing.interestRate', label: 'Interest Rate', editable: true, type: 'number' as const },
  { key: 'financing.loanType', label: 'Loan Type', editable: true, type: 'text' as const },
  { key: 'financing.lender', label: 'Lender', editable: true, type: 'text' as const },
  { key: 'inspection.date', label: 'Inspection Date', editable: true, type: 'date' as const },
  { key: 'inspection.inspector', label: 'Inspector', editable: true, type: 'text' as const },
  { key: 'inspection.passed', label: 'Inspection Passed', editable: true, type: 'select' as const, options: ['Yes', 'No'] },
  { key: 'appraisal.value', label: 'Appraisal Value', editable: true, type: 'number' as const },
  { key: 'appraisal.appraiser', label: 'Appraiser', editable: true, type: 'text' as const },
  { key: 'appraisal.date', label: 'Appraisal Date', editable: true, type: 'date' as const },
  { key: 'title.company', label: 'Title Company', editable: true, type: 'text' as const },
  { key: 'title.policyNumber', label: 'Policy Number', editable: true, type: 'text' as const },
  { key: 'notes', label: 'Notes', editable: true, type: 'text' as const },
  { key: 'lastUpdated', label: 'Last Updated', editable: true, type: 'date' as const }
];

export default function TransactionsAdminPage() {
  const [transactionData, setTransactionData] = useState<TransactionData[]>([]);
  const [isEditing, setIsEditing] = useState(false);
  const [hasChanges, setHasChanges] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [showUploadModal, setShowUploadModal] = useState(false);
  const [pendingData, setPendingData] = useState<TransactionData[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // Fetch existing data on page load
  useEffect(() => {
    const fetchExistingData = async () => {
      try {
        setIsLoading(true);
        const response = await fetch('/api/admin/transactions');
        
        if (response.ok) {
          const result = await response.json();
          if (result.data && Array.isArray(result.data)) {
            setTransactionData(result.data);
            setSuccess(null);
            setError(null);
          } else {
            setTransactionData([]);
            setError(null);
            setSuccess(null);
          }
        } else {
          setError('Failed to fetch existing transaction data');
          setTransactionData([]);
        }
      } catch (err) {
        console.error('Error fetching transaction data:', err);
        setError('Failed to fetch existing transaction data');
        setTransactionData([]);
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

      // Convert parsed data to TransactionData format
      const formattedData: TransactionData[] = data.map((row, index) => ({
        id: String(row.id || `transaction-${index + 1}`),
        propertyId: String(row.propertyId || ''),
        propertyName: String(row.propertyName || ''),
        propertyType: String(row.propertyType || 'Office'),
        propertyLocation: String(row.propertyLocation || ''),
        buyer: String(row.buyer || ''),
        seller: String(row.seller || ''),
        transactionType: String(row.transactionType || 'Sale'),
        price: parseMonetaryValue(row.price),
        pricePerSqft: parseMonetaryValue(row.pricePerSqft),
        size: parseMonetaryValue(row.size),
        transactionDate: String(row.transactionDate || new Date().toISOString().split('T')[0]),
        closingDate: String(row.closingDate || new Date().toISOString().split('T')[0]),
        status: String(row.status || 'Pending'),
        agent: String(row.agent || ''),
        broker: String(row.broker || ''),
        commission: parseMonetaryValue(row.commission),
        fees: parseMonetaryValue(row.fees),
        taxes: parseMonetaryValue(row.taxes),
        netProceeds: parseMonetaryValue(row.netProceeds),
        financing: {
          loanAmount: parseMonetaryValue(row.loanAmount),
          downPayment: parseMonetaryValue(row.downPayment),
          interestRate: parseMonetaryValue(row.interestRate),
          loanType: String(row.loanType || ''),
          lender: String(row.lender || '')
        },
        inspection: {
          date: String(row.inspectionDate || ''),
          inspector: String(row.inspector || ''),
          issues: Array.isArray(row.inspectionIssues) ? row.inspectionIssues as string[] : (row.inspectionIssues ? String(row.inspectionIssues).split(',') : []),
          passed: String(row.inspectionPassed) === 'Yes' || row.inspectionPassed === true
        },
        appraisal: {
          value: parseMonetaryValue(row.appraisalValue),
          appraiser: String(row.appraiser || ''),
          date: String(row.appraisalDate || '')
        },
        title: {
          company: String(row.titleCompany || ''),
          policyNumber: String(row.policyNumber || ''),
          issues: Array.isArray(row.titleIssues) ? row.titleIssues as string[] : (row.titleIssues ? String(row.titleIssues).split(',') : [])
        },
        contingencies: Array.isArray(row.contingencies) ? row.contingencies as string[] : (row.contingencies ? String(row.contingencies).split(',') : []),
        notes: String(row.notes || ''),
        documents: Array.isArray(row.documents) ? row.documents as string[] : (row.documents ? String(row.documents).split(',') : []),
        lastUpdated: String(row.lastUpdated || new Date().toISOString().split('T')[0])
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
    const newData = [...transactionData];
    const transaction = { ...newData[index] };
    
    // Handle nested field updates
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      if (parent === 'financing' || parent === 'inspection' || parent === 'appraisal' || parent === 'title') {
        const parentObj = transaction[parent as keyof TransactionData] as Record<string, unknown>;
        (transaction as Record<string, unknown>)[parent] = { ...parentObj, [child]: value };
      }
    } else {
      (transaction as Record<string, unknown>)[field] = value;
    }
    
    newData[index] = transaction;
    setTransactionData(newData);
    setHasChanges(true);
  };

  const handleDelete = async (index: number) => {
    const itemToDelete = transactionData[index];
    
    if (!itemToDelete) {
      setError('Item not found for deletion');
      return;
    }

    try {
      // Delete from database immediately
      const response = await fetch('/api/admin/transactions', {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ id: itemToDelete.id }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to delete transaction record');
      }

      // Remove from local state after successful database deletion
      const newData = transactionData.filter((_, i) => i !== index);
      setTransactionData(newData);
      
      // Show success message
      setSuccess(`Transaction record "${itemToDelete.propertyName}" deleted successfully from database`);
      setError(null);
      
      // Reset editing state since we've made a change
      setHasChanges(true);
      
    } catch (err) {
      console.error('Error deleting transaction record:', err);
      setError(err instanceof Error ? err.message : 'Failed to delete transaction record');
      setSuccess(null);
    }
  };

  const handleSave = async () => {
    if (transactionData.length === 0) {
      setError('No data to save. Please upload an Excel file first.');
      return;
    }

    setIsSaving(true);
    setError(null);
    setSuccess(null);

    try {
      const response = await fetch('/api/admin/transactions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(transactionData),
      });

      const result = await response.json();

      if (!response.ok) {
        // Handle different types of errors
        let errorMessage = 'Failed to save transaction data';
        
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
          errorMessage += '\n\n⚠️ Duplicate Data Detected: Some records have duplicate IDs. Please ensure all transaction IDs are unique.';
        }

        throw new Error(errorMessage);
      }

      setHasChanges(false);
      setSuccess(`Transaction data saved successfully! ${result.count} records saved to database.`);
      setError(null);
    } catch (err) {
      console.error('Error saving transaction data:', err);
      
      let errorMessage = 'Failed to save transaction data to database';
      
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
      setTransactionData(pendingData);
      setSuccess(`Successfully imported ${pendingData.length} transaction records (replaced existing data)`);
    } else {
      setTransactionData([...transactionData, ...pendingData]);
      setSuccess(`Successfully imported ${pendingData.length} transaction records (appended to existing data)`);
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
      <div className="bg-gradient-to-r from-slate-50 to-violet-50 rounded-xl p-8 border border-slate-200">
        <div className="flex items-center space-x-4">
          <div className="w-16 h-16 bg-violet-600 rounded-xl flex items-center justify-center">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
            </svg>
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Transactions Data Management</h1>
            <p className="text-slate-600 mt-1">Upload and manage transaction records and financial data</p>
          </div>
        </div>
      </div>

      {/* Upload Section */}
      <div className="bg-white rounded-xl border border-slate-200 p-8">
        <div className="flex items-center space-x-3 mb-6">
          <div className="w-8 h-8 bg-violet-100 rounded-lg flex items-center justify-center">
            <svg className="w-5 h-5 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
        <div className="mt-6 p-6 bg-gradient-to-br from-violet-50 to-purple-50 border border-violet-200 rounded-lg">
          <div className="flex items-center space-x-3 mb-4">
            <div className="w-6 h-6 bg-violet-100 rounded-lg flex items-center justify-center">
              <svg className="w-4 h-4 text-violet-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-slate-900">Expected Excel Format</h3>
          </div>
          <div className="bg-white rounded-lg p-4 border border-violet-200">
            <p className="text-slate-700 leading-relaxed">
              Your Excel file should contain columns for: <span className="font-semibold text-violet-900">propertyName, propertyType, propertyLocation, 
              buyer, seller, transactionType, price, pricePerSqft, size, transactionDate, closingDate, 
              status, agent, broker, commission, fees, taxes, netProceeds, loanAmount, downPayment, 
              interestRate, loanType, lender, inspectionDate, inspector, inspectionPassed, appraisalValue, 
              appraiser, appraisalDate, titleCompany, policyNumber, notes, lastUpdated</span>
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
      {transactionData.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 p-8">
          <div className="flex items-center space-x-3 mb-6">
            <div className="w-8 h-8 bg-slate-100 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-slate-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-slate-900">Transactions Data</h2>
          </div>
          <DataTable
            data={transactionData}
            columns={TRANSACTION_COLUMNS}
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
