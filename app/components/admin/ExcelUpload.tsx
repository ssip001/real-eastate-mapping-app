'use client';

import React, { useState, useRef } from 'react';
import * as XLSX from 'xlsx';

interface ExcelUploadProps {
  onDataParsed: (data: Record<string, unknown>[]) => void;
  onError: (error: string) => void;
  acceptedFileTypes?: string;
  maxFileSize?: number; // in MB
}

export default function ExcelUpload({
  onDataParsed,
  onError,
  acceptedFileTypes = '.xlsx,.xls',
  maxFileSize = 10
}: ExcelUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFile = (file: File) => {
    if (!file) return;

    // Validate file type
    const validTypes = acceptedFileTypes.split(',').map(type => type.trim());
    const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
    
    if (!validTypes.includes(fileExtension)) {
      onError(`Invalid file type. Please upload ${acceptedFileTypes} files only.`);
      return;
    }

    // Validate file size
    if (file.size > maxFileSize * 1024 * 1024) {
      onError(`File size too large. Maximum size is ${maxFileSize}MB.`);
      return;
    }

    setIsProcessing(true);

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        
        let parsedData: Record<string, unknown>[] = [];
        
        try {
          parsedData = XLSX.utils.sheet_to_json(worksheet) as Record<string, unknown>[];
          console.log('Method 1 - Direct object conversion:', parsedData.slice(0, 3));
        } catch (error) {
          console.log('Method 1 failed:', error);
        }
        
        if (parsedData.length === 0) {
          try {
            const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 }) as unknown[][];
            const headers = jsonData[0] as string[];
            const rows = jsonData.slice(1) as unknown[][];
            
            console.log('Method 2 - Array conversion headers:', headers);
            console.log('Method 2 - Array conversion rows count:', rows.length);
            
            if (headers && headers.length > 0) {
              parsedData = rows.map(row => {
                const obj: Record<string, unknown> = {};
                headers.forEach((header, index) => {
                  if (header && header.trim()) {
                    obj[header.trim()] = row[index] || '';
                  }
                });
                return obj;
              });
            }
          } catch (error) {
            console.log('Method 2 failed:', error);
          }
        }
        
        console.log('Final parsed data sample:', parsedData.slice(0, 3));
        
        if (parsedData.length === 0) {
          onError('Could not parse Excel file. Please check the file format and ensure it has data.');
          return;
        }

        console.log('Parsed data sample:', parsedData.slice(0, 3)); // Debug log
        onDataParsed(parsedData);
      } catch (error) {
        onError('Error parsing Excel file. Please check the file format.');
        console.error('Excel parsing error:', error);
      } finally {
        setIsProcessing(false);
      }
    };

    reader.onerror = () => {
      onError('Error reading file. Please try again.');
      setIsProcessing(false);
    };

    reader.readAsBinaryString(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFile(files[0]);
    }
  };

  const handleClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full">
      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
          isDragging
            ? 'border-blue-400 bg-blue-50'
            : 'border-gray-300 hover:border-gray-400'
        } ${isProcessing ? 'opacity-50 cursor-not-allowed' : ''}`}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={handleClick}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept={acceptedFileTypes}
          onChange={handleFileInput}
          className="hidden"
          disabled={isProcessing}
        />
        
        {isProcessing ? (
          <div className="space-y-4">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
            <p className="text-gray-600">Processing Excel file...</p>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="mx-auto w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center">
              <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
            </div>
            <div>
              <p className="text-lg font-medium text-gray-900">
                {isDragging ? 'Drop the Excel file here' : 'Upload Excel File'}
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Drag and drop or click to select
              </p>
              <p className="text-xs text-gray-400 mt-2">
                Accepted formats: {acceptedFileTypes} (Max {maxFileSize}MB)
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
