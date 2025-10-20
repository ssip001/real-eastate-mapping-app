"use client";

import { useParams } from 'next/navigation';
import Header from '../../components/Header';

export default function AssetDetailPage() {
  const params = useParams();
  const assetId = params.id;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header isAuthenticated={true} activateTab="Map" />
      
      <div className="max-w-4xl mx-auto py-12 px-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              Asset Details
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              This is a placeholder page for Asset #{assetId}
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h2 className="text-xl font-semibold text-blue-900 mb-2">
                Asset Detail Page
              </h2>
              <p className="text-blue-700">
                This page will be developed to show detailed information about the selected property.
                Currently using mockup data for demonstration purposes.
              </p>
            </div>
            <div className="mt-8">
              <a
                href="/map"
                className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 transition-colors"
              >
                ← Back to Map
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
