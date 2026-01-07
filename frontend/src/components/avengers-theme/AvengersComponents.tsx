import React from 'react';

interface AvengersButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
}

export const AvengersButton: React.FC<AvengersButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary',
  className = '' 
}) => {
  const baseClasses = "px-4 py-2 rounded-md font-bold transition duration-300 focus:outline-none focus:ring-2";
  
  const variantClasses = variant === 'primary' 
    ? "bg-avengers-red hover:bg-avengers-orange text-white avengers-glow-sm focus:ring-avengers-red" 
    : "bg-avengers-gold hover:bg-yellow-500 text-avengers-dark focus:ring-avengers-gold";
  
  return (
    <button
      onClick={onClick}
      className={`${baseClasses} ${variantClasses} ${className}`}
    >
      {children}
    </button>
  );
};

interface AvengersCardProps {
  children: React.ReactNode;
  className?: string;
}

export const AvengersCard: React.FC<AvengersCardProps> = ({ 
  children, 
  className = '' 
}) => {
  return (
    <div className={`bg-gray-900 border border-gray-700 rounded-lg p-6 ${className}`}>
      {children}
    </div>
  );
};

interface AvengersHeaderProps {
  children: React.ReactNode;
  glow?: 'red' | 'gold' | 'none';
  className?: string;
}

export const AvengersHeader: React.FC<AvengersHeaderProps> = ({ 
  children, 
  glow = 'gold',
  className = '' 
}) => {
  const glowClass = glow === 'red' 
    ? 'avengers-glow avengers-glow-red' 
    : glow === 'gold' 
      ? 'avengers-glow avengers-glow-gold' 
      : '';
  
  return (
    <h1 className={`text-3xl font-bold ${glowClass} ${className}`}>
      {children}
    </h1>
  );
};