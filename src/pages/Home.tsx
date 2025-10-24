/**
 * Home page component with portal selection
 */
import React from 'react';
import { PortalSelector } from '../components/PortalSelector';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      <div className="container mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Welcome to <span className="text-red-700">Execution Edge</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Your integrated platform for strategic execution, management, and technology innovation.
            Taking You There with precision and expertise.
          </p>
        </div>

        {/* Portal Selection */}
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl font-semibold text-gray-800 dark:text-white text-center mb-12">
            Select Your Portal
          </h2>
          <PortalSelector />
        </div>

        {/* Features Overview */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-lg flex items-center justify-center mb-4">
              <span className="text-red-700 dark:text-red-300 font-bold text-lg">W</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">WorkHub</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Streamline your daily operations with time tracking, task management, and personal productivity tools.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center mb-4">
              <span className="text-blue-700 dark:text-blue-300 font-bold text-lg">M</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Manage360</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Comprehensive management dashboard with approvals, analytics, and strategic oversight capabilities.
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-lg flex items-center justify-center mb-4">
              <span className="text-green-700 dark:text-green-300 font-bold text-lg">T</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">TechCore</h3>
            <p className="text-gray-600 dark:text-gray-300">
              Advanced technology platform with AI tools, data analytics, and innovation management systems.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}