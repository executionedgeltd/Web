/**
 * Brand logo component using the actual Execution Edge logo
 * Updated with the provided logo URL
 */
import React from 'react';

interface BrandLogoWithImageProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandLogoWithImage: React.FC<BrandLogoWithImageProps> = ({ 
  size = 'md',
  className = ''
}) => {
  const sizeClasses = {
    sm: 'h-8',
    md: 'h-12', 
    lg: 'h-16'
  };

  return (
    <div className={`flex items-center ${className}`}>
      <img 
        src="https://ik.imagekit.io/BenjiGlobal/Execution%20Edge%20Logo_page-0001.jpg?updatedAt=1761149218642"
        alt="Execution Edge"
        className={`${sizeClasses[size]} object-contain`}
      />
    </div>
  );
};