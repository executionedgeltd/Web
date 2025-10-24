/**
 * Header component for Execution Edge platform
 * Displays brand identity and navigation with red and white theme
 */
import React from 'react';

interface HeaderProps {
  currentPortal?: 'workhub' | 'manage360' | 'techcore';
}

export const Header: React.FC<HeaderProps> = ({ currentPortal = 'workhub' }) => {
  return (
    <header className="bg-gradient-to-r from-red-800 to-red-900 text-white shadow-lg">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-white rounded-lg p-2">
              <div className="text-red-900 font-bold text-xl tracking-tight">
                EXECUTION<br />EDGE
              </div>
            </div>
            <div>
              <h1 className="text-2xl font-bold">Execution Edge</h1>
              <p className="text-red-200 text-sm">Taking You There</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-6">
            <div className="bg-red-700 px-4 py-2 rounded-lg">
              <span className="font-semibold capitalize">{currentPortal}</span>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                <span className="font-semibold">JD</span>
              </div>
              <div>
                <p className="text-sm font-medium">John Doe</p>
                <p className="text-red-200 text-xs">Consultant</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};
