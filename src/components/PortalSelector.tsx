/**
 * Portal selector component for choosing between different platform portals
 */
import React from 'react';
import { Link } from 'react-router';
import { Clock, BarChart3, Cpu } from 'lucide-react';

export const PortalSelector: React.FC = () => {
  const portals = [
    {
      id: 'workhub',
      title: 'WorkHub',
      description: 'Time tracking, task management, and personal productivity tools',
      icon: Clock,
      color: 'red',
      path: '/workhub'
    },
    {
      id: 'manage360',
      title: 'Manage360',
      description: 'Management dashboard with approvals, analytics, and strategic oversight',
      icon: BarChart3,
      color: 'blue',
      path: '/manage360'
    },
    {
      id: 'techcore',
      title: 'TechCore',
      description: 'AI tools, data analytics, and innovation management systems',
      icon: Cpu,
      color: 'green',
      path: '/techcore'
    }
  ];

  const colorClasses = {
    red: 'bg-red-600 hover:bg-red-700 border-red-700',
    blue: 'bg-blue-600 hover:bg-blue-700 border-blue-700',
    green: 'bg-green-600 hover:bg-green-700 border-green-700'
  };

  const iconColorClasses = {
    red: 'text-red-600',
    blue: 'text-blue-600',
    green: 'text-green-600'
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {portals.map((portal) => {
        const IconComponent = portal.icon;
        return (
          <Link
            key={portal.id}
            to={portal.path}
            className="group block transform transition-all duration-300 hover:scale-105"
          >
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden h-full">
              <div className={`${colorClasses[portal.color]} p-6 text-white`}>
                <div className="flex items-center justify-between">
                  <IconComponent className="w-8 h-8" />
                  <span className="text-2xl font-bold">{portal.title}</span>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                  {portal.description}
                </p>
                <div className="mt-4 flex items-center text-sm font-medium text-gray-500 dark:text-gray-400">
                  <span>Access Portal</span>
                  <span className="ml-2 transform group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
};