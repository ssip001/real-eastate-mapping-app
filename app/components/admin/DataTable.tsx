'use client';

import React, { useState, useMemo } from 'react';
import PaginationCmp from '@/app/components/basic/Pagination';

interface DataTableProps<T = Record<string, unknown>> {
  data: T[];
  columns: {
    key: string;
    label: string;
    type?: 'text' | 'number' | 'date' | 'select';
    options?: string[];
    editable?: boolean;
  }[];
  onEdit: (index: number, field: string, value: string | number) => void;
  onDelete: (index: number) => void;
  onSave: () => void;
  onCancel: () => void;
  isEditing?: boolean;
  hasChanges?: boolean;
  setIsEditing?: (editing: boolean) => void;
  itemsPerPage?: number;
  isSaving?: boolean;
  stickyColumns?: number; // Number of columns to make sticky from the left
}

export default function DataTable<T = Record<string, unknown>>({
  data,
  columns,
  onEdit,
  onDelete,
  onSave,
  onCancel,
  isEditing = false,
  hasChanges = false,
  setIsEditing,
  itemsPerPage = 10,
  isSaving = false,
  stickyColumns = 0
}: DataTableProps<T>) {
  const [editingCell, setEditingCell] = useState<{ row: number; col: string } | null>(null);
  const [editValue, setEditValue] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pageSize, setPageSize] = useState(itemsPerPage);

  // Pagination calculations
  const totalPages = Math.ceil(data.length / pageSize);
  const startIndex = (currentPage - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  const paginatedData = useMemo(() => data.slice(startIndex, endIndex), [data, startIndex, endIndex]);

  // Reset to first page when data changes
  React.useEffect(() => {
    setCurrentPage(1);
  }, [data.length]);

  // Helper function to safely access nested properties
  const getNestedValue = (obj: unknown, path: string): unknown => {
    return path.split('.').reduce((current: unknown, key: string) => {
      if (current && typeof current === 'object' && key in current) {
        return (current as Record<string, unknown>)[key];
      }
      return undefined;
    }, obj);
  };

  const handleCellClick = (rowIndex: number, field: string, currentValue: unknown) => {
    if (!isEditing) return;
    
    const column = columns.find(col => col.key === field);
    if (!column?.editable) return;
    
    setEditingCell({ row: rowIndex, col: field });
    setEditValue(currentValue?.toString() || '');
  };

  const handleCellSave = () => {
    if (editingCell) {
      // Convert paginated row index back to actual data index
      const actualIndex = startIndex + editingCell.row;
      onEdit(actualIndex, editingCell.col, editValue);
      setEditingCell(null);
      setEditValue('');
    }
  };

  const handleCellCancel = () => {
    setEditingCell(null);
    setEditValue('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleCellSave();
    } else if (e.key === 'Escape') {
      handleCellCancel();
    }
  };

  const handleDeleteRow = (rowIndex: number) => {
    // Convert paginated row index back to actual data index
    const actualIndex = startIndex + rowIndex;
    onDelete(actualIndex);
  };

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const handlePageSizeChange = (newPageSize: number) => {
    setPageSize(newPageSize);
    setCurrentPage(1); // Reset to first page when changing page size
  };

  const renderCellContent = (rowIndex: number, field: string, value: unknown) => {
    const column = columns.find(col => col.key === field);
    const isEditingThisCell = editingCell?.row === rowIndex && editingCell?.col === field;
    
    if (isEditingThisCell) {
      if (column?.type === 'select' && column.options) {
        return (
          <select
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleCellSave}
            onKeyDown={handleKeyPress}
            className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          >
            {column.options.map(option => (
              <option key={option} value={option}>{option}</option>
            ))}
          </select>
        );
      } else {
        return (
          <input
            type={column?.type === 'number' ? 'number' : 'text'}
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleCellSave}
            onKeyDown={handleKeyPress}
            className="w-full px-2 py-1 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
            autoFocus
          />
        );
      }
    }
    
    return (
      <span 
        className={`${column?.editable && isEditing ? 'cursor-pointer hover:bg-gray-100' : ''}`}
        onClick={() => handleCellClick(rowIndex, field, value)}
      >
        {value?.toString() || '-'}
      </span>
    );
  };

  // Calculate sticky column styles
  const getStickyColumnStyle = (columnIndex: number) => {
    if (columnIndex >= stickyColumns) return {};
    
    let leftPosition = 0;
    for (let i = 0; i < columnIndex; i++) {
      // Approximate column width based on content type
      const column = columns[i];
      if (column.key === 'jrnId' || column.key === 'tseId') {
        leftPosition += 80; // Narrow columns
      } else if (column.key === 'name') {
        leftPosition += 200; // Wide name column
      } else {
        leftPosition += 120; // Default width
      }
    }
    
    return {
      position: 'sticky' as const,
      left: `${leftPosition}px`,
      zIndex: 15,
      backgroundColor: 'white',
      boxShadow: columnIndex < stickyColumns - 1 ? '2px 0 4px rgba(0, 0, 0, 0.1)' : 'none'
    };
  };

  const getStickyHeaderStyle = (columnIndex: number) => {
    if (columnIndex >= stickyColumns) return {};
    
    let leftPosition = 0;
    for (let i = 0; i < columnIndex; i++) {
      const column = columns[i];
      if (column.key === 'jrnId' || column.key === 'tseId') {
        leftPosition += 80;
      } else if (column.key === 'name') {
        leftPosition += 200;
      } else {
        leftPosition += 120;
      }
    }
    
    return {
      position: 'sticky' as const,
      left: `${leftPosition}px`,
      zIndex: 25,
      backgroundColor: '#f9fafb',
      boxShadow: columnIndex < stickyColumns - 1 ? '2px 0 4px rgba(0, 0, 0, 0.1)' : 'none'
    };
  };

  if (data.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No data available. Upload an Excel file to get started.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Action Buttons */}
      <div className="flex justify-between items-center">
        <div className="flex space-x-2">
          {!isEditing ? (
            <button
              onClick={() => setIsEditing?.(true)}
              className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Edit Data
            </button>
          ) : (
            <button
              onClick={onCancel}
              className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700"
            >
              Cancel Editing
            </button>
          )}
          
          <button
            onClick={onSave}
            disabled={data.length === 0 || isSaving || !hasChanges}
            className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2"
            title={
              data.length === 0 
                ? 'No data to save' 
                : !hasChanges 
                  ? 'No changes to save' 
                  : isSaving 
                    ? 'Saving...' 
                    : 'Save changes to database'
            }
          >
            {isSaving && (
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
              </svg>
            )}
            <span>{isSaving ? 'Saving...' : 'Save to Database'}</span>
          </button>
        </div>
        
        <div className="text-sm text-gray-500">
          {data.length} records
        </div>
      </div>

      {/* Table */}
      <div className="overflow-x-auto border border-gray-200 rounded-lg w-full">
        <table className="bg-white w-full" style={{ minWidth: 'max-content' }}>
          <thead className="bg-gray-50">
            <tr>
              {columns.map((column, columnIndex) => (
                <th
                  key={column.key}
                  className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                  style={getStickyHeaderStyle(columnIndex)}
                >
                  {column.label}
                </th>
              ))}
              {isEditing && (
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider whitespace-nowrap min-w-[100px]">
                  Actions
                </th>
              )}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {paginatedData.map((row, rowIndex) => (
              <tr key={startIndex + rowIndex} className="hover:bg-gray-50">
                {columns.map((column, columnIndex) => (
                  <td
                    key={column.key}
                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                    style={getStickyColumnStyle(columnIndex)}
                  >
                    {renderCellContent(rowIndex, column.key, getNestedValue(row, column.key))}
                  </td>
                ))}
                {isEditing && (
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium min-w-[100px]">
                    <button
                      onClick={() => handleDeleteRow(rowIndex)}
                      className="text-red-600 hover:text-red-900"
                    >
                      Delete
                    </button>
                  </td>
                )}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination and Page Size Selector */}
      <div className="flex justify-center items-center space-x-4 mt-6">
        {totalPages > 1 && (
          <PaginationCmp
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        )}
        <div className="flex items-center space-x-2 text-sm text-gray-500">
          <label htmlFor="pageSize" className="text-sm font-medium">Show:</label>
          <select
            id="pageSize"
            value={pageSize}
            onChange={(e) => handlePageSizeChange(Number(e.target.value))}
            className="px-2 py-1 border border-gray-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
          <span>per page</span>
        </div>
      </div>

      {/* Page Info */}
      <div className="flex justify-between items-center mt-4 text-sm text-gray-500">
        <span>
          Showing {startIndex + 1} to {Math.min(endIndex, data.length)} of {data.length} entries
        </span>
        <span>
          Page {currentPage} of {totalPages}
        </span>
      </div>
    </div>
  );
}