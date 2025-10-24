/**
 * Brand logo component for Execution Edge
 * Creates a stylized text-based logo matching the brand identity
 */
import React from 'react';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  variant?: 'light' | 'dark';
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ 
  size = 'md', 
  variant = 'light' 
}) => {
  const sizeClasses = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl'
  };

  const variantClasses = {
    light: 'text-white',
    dark: 'text-red-900'
  };

  return (
    <div className={`font-bold tracking-tight ${sizeClasses[size]} ${variantClasses[variant]}`}>
      <div className="leading-tight">EXECUTION</div>
      <div className="leading-tight">EDGE</div>
    </div>
  );
};
