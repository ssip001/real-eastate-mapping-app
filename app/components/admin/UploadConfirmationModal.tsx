'use client';

import React from 'react';

interface UploadConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (action: 'append' | 'replace') => void;
  dataCount: number;
  currentDataCount: number;
  dataType: string;
}

export default function UploadConfirmationModal({
  isOpen,
  onClose,
  onConfirm,
  dataCount,
  currentDataCount,
  dataType
}: UploadConfirmationModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full mx-4">
        <div className="p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">
              Confirm Data Upload
            </h3>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="mb-6">
            <p className="text-gray-600 mb-4">
              You&apos;ve uploaded <span className="font-semibold text-blue-600">{dataCount}</span> new {dataType} records.
              {currentDataCount > 0 && (
                <span> You currently have <span className="font-semibold text-gray-700">{currentDataCount}</span> records in the table.</span>
              )}
            </p>
            
            <p className="text-gray-600 mb-4">
              How would you like to handle the new data?
            </p>

            {/* Options */}
            <div className="space-y-3">
              <div 
                onClick={() => onConfirm('replace')}
                className="p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-5 h-5 border-2 border-red-500 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Replace All Data</h4>
                    <p className="text-sm text-gray-600">
                      Clear the current table and replace with the new data ({dataCount} records)
                    </p>
                  </div>
                </div>
              </div>

              <div 
                onClick={() => onConfirm('append')}
                className="p-4 border border-gray-200 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
              >
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0">
                    <div className="w-5 h-5 border-2 border-green-500 rounded-full flex items-center justify-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-medium text-gray-900">Append to Existing Data</h4>
                    <p className="text-sm text-gray-600">
                      Add the new data to the existing table ({currentDataCount + dataCount} total records)
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end space-x-3">
            <button
              onClick={onClose}
              className="px-4 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
