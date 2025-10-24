/**
 * Header component with brand logo and navigation
 */
import React from 'react';
import { BrandLogoWithImage } from './BrandLogoWithImage';
import { ThemeToggle } from '../ThemeToggle';
import { Link, useNavigate } from 'react-router';
import { LogOut, User } from 'lucide-react';

export const HeaderWithLogo: React.FC = () => {
  const navigate = useNavigate();

  // Mock user data for header display
  const user = {
    id: '1',
    name: 'John Doe',
    email: 'john.doe@executionedge.com',
    role: 'Consultant'
  };

  const handleLogout = () => {
    // Clear any stored user data
    localStorage.removeItem('executionEdge_user');
    navigate('/login');
  };

  return (
    <header className="bg-gradient-to-r from-red-800 to-red-900 text-white shadow-lg border-b border-red-700">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Brand Section */}
          <div className="flex items-center space-x-6">
            <BrandLogoWithImage size="md" />
            <div className="hidden md:block">
              <h1 className="text-2xl font-bold">Execution Edge</h1>
              <p className="text-red-200 text-sm">Taking You There</p>
            </div>
          </div>
          
          {/* Navigation & Controls */}
          <div className="flex items-center space-x-6">
            {/* Navigation Links */}
            <nav className="hidden md:flex items-center space-x-6">
              <Link 
                to="/" 
                className="text-white hover:text-red-200 transition-colors font-medium"
              >
                Home
              </Link>
              <Link 
                to="/workhub" 
                className="text-white hover:text-red-200 transition-colors font-medium"
              >
                WorkHub
              </Link>
              <Link 
                to="/manage360" 
                className="text-white hover:text-red-200 transition-colors font-medium"
              >
                Manage360
              </Link>
              <Link 
                to="/techcore" 
                className="text-white hover:text-red-200 transition-colors font-medium"
              >
                TechCore
              </Link>
            </nav>
            
            {/* Theme Toggle */}
            <ThemeToggle />
            
            {/* User Profile */}
            <div className="flex items-center space-x-3">
              <div className="flex items-center space-x-3 group relative">
                <div className="w-10 h-10 bg-red-600 rounded-full flex items-center justify-center">
                  <User className="h-5 w-5" />
                </div>
                <div className="hidden md:block">
                  <p className="text-sm font-medium">{user.name}</p>
                  <p className="text-red-200 text-xs">{user.role}</p>
                </div>
                
                {/* Logout Dropdown */}
                <div className="absolute top-full right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-md shadow-lg border border-gray-200 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="p-2">
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center space-x-2 px-3 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
                    >
                      <LogOut className="h-4 w-4" />
                      <span>Sign Out</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};