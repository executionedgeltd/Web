/**
 * WorkHub portal page for time tracking and personal productivity
 */
import React from 'react';
import { PersonalDashboard } from '../components/WorkHub/PersonalDashboard';
import { TimeEntryForm } from '../components/WorkHub/TimeEntryForm';

export default function WorkHub() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            WorkHub Portal
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Streamline your daily operations with time tracking, task management, and personal productivity tools.
          </p>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Dashboard */}
          <div className="lg:col-span-2">
            <PersonalDashboard />
          </div>

          {/* Right Column - Time Entry Form */}
          <div className="lg:col-span-1">
            <TimeEntryForm />
          </div>
        </div>

        {/* Quick Actions */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700 text-center">
            <div className="w-12 h-12 bg-red-100 dark:bg-red-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-red-600 dark:text-red-300 font-bold text-lg">📊</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Weekly Reports
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Generate detailed time reports and analytics
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700 text-center">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-blue-600 dark:text-blue-300 font-bold text-lg">⏱️</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Quick Timer
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Start tracking time instantly with one click
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 border border-gray-200 dark:border-gray-700 text-center">
            <div className="w-12 h-12 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-green-600 dark:text-green-300 font-bold text-lg">🎯</span>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
              Goals Tracking
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-300">
              Monitor your productivity goals and targets
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}