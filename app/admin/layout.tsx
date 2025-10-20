'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState(pathname);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingPath, setLoadingPath] = useState('');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);

  // Check authentication on component mount
  useEffect(() => {
    const checkAuth = () => {
      const authStatus = localStorage.getItem('adminAuthenticated');
      setIsAuthenticated(authStatus === 'true');
      setIsCheckingAuth(false);
      
      // If not authenticated and not on login page, redirect to login
      if (authStatus !== 'true' && pathname !== '/admin/login') {
        router.push('/admin/login');
      }
    };

    checkAuth();
  }, [pathname, router]);

  // Update active tab when pathname changes (after navigation completes)
  useEffect(() => {
    setActiveTab(pathname);
    setIsLoading(false);
    setLoadingPath('');
  }, [pathname]);

  const handleTabClick = (href: string, e: React.MouseEvent) => {
    e.preventDefault();
    
    // If clicking the same tab, don't do anything
    if (href === pathname) return;
    
    // Immediately set active tab and show loading
    setActiveTab(href);
    setIsLoading(true);
    setLoadingPath(href);
    
    // Navigate to the new page
    router.push(href);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminAuthenticated');
    setIsAuthenticated(false);
    router.push('/admin/login');
  };

  // Show loading spinner while checking authentication
  if (isCheckingAuth) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="flex flex-col items-center space-y-4">
          <div className="animate-spin h-8 w-8 border-4 border-blue-700 border-t-transparent rounded-full"></div>
          <p className="text-gray-600">Checking authentication...</p>
        </div>
      </div>
    );
  }

  // If not authenticated and not on login page, don't render the layout
  if (!isAuthenticated && pathname !== '/admin/login') {
    return null;
  }

  // If on login page, render children directly without sidebar
  if (pathname === '/admin/login') {
    return <>{children}</>;
  }

  return (
    <div className="bg-gray-50">
      <div className="flex min-h-screen">
        {/* Sidebar */}
        <div className="w-48 bg-white shadow-lg flex flex-col h-screen">
          <div className="p-4">
            <Image
              src="/assets/icons/logo.png"
              alt="Japan Realty Network"
              width={120}
              height={20}
              className="object-contain"
            />
          </div>
          
          <nav className="mt-6 flex-1">
            <div className="px-6 py-3">
              <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                Data Management
              </h3>
            </div>
            
            <div className="space-y-1">
              <button
                onClick={(e) => handleTabClick('/admin', e)}
                className={`w-full text-left block px-6 py-3 text-sm font-medium transition-colors ${
                  activeTab === '/admin' 
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' 
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>Dashboard</span>
                  {isLoading && loadingPath === '/admin' && (
                    <div className="animate-spin h-4 w-4 border-2 border-blue-700 border-t-transparent rounded-full"></div>
                  )}
                </div>
              </button>
              <button
                onClick={(e) => handleTabClick('/admin/reit', e)}
                className={`w-full text-left block px-6 py-3 text-sm font-medium transition-colors ${
                  activeTab === '/admin/reit' 
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' 
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>REIT Data</span>
                  {isLoading && loadingPath === '/admin/reit' && (
                    <div className="animate-spin h-4 w-4 border-2 border-blue-700 border-t-transparent rounded-full"></div>
                  )}
                </div>
              </button>
              <button
                onClick={(e) => handleTabClick('/admin/properties', e)}
                className={`w-full text-left block px-6 py-3 text-sm font-medium transition-colors ${
                  activeTab === '/admin/properties' 
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' 
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>Properties Data</span>
                  {isLoading && loadingPath === '/admin/properties' && (
                    <div className="animate-spin h-4 w-4 border-2 border-blue-700 border-t-transparent rounded-full"></div>
                  )}
                </div>
              </button>
              <button
                onClick={(e) => handleTabClick('/admin/transactions', e)}
                className={`w-full text-left block px-6 py-3 text-sm font-medium transition-colors ${
                  activeTab === '/admin/transactions' 
                    ? 'bg-blue-50 text-blue-700 border-r-2 border-blue-700' 
                    : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span>Transactions Data</span>
                  {isLoading && loadingPath === '/admin/transactions' && (
                    <div className="animate-spin h-4 w-4 border-2 border-blue-700 border-t-transparent rounded-full"></div>
                  )}
                </div>
              </button>
            </div>
          </nav>

          {/* Logout Button */}
          <div className="p-6 border-t border-gray-200">
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center px-4 py-2 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-lg transition-colors"
            >
              <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              Logout
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1">
          <div className="p-6 bg-white min-h-full">
            {isLoading ? (
              <div className="flex items-center justify-center h-64">
                <div className="flex flex-col items-center space-y-4">
                  <div className="animate-spin h-8 w-8 border-4 border-blue-700 border-t-transparent rounded-full"></div>
                  <p className="text-gray-600">Loading...</p>
                </div>
              </div>
            ) : (
              children
            )}
          </div>
        </div>
      </div>
    </div>
  );
}