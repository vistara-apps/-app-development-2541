import React from 'react';

const Card = ({ children, variant = 'default', className = '', ...props }) => {
  const variants = {
    default: 'glass-card',
    elevated: 'glass-card shadow-modal',
  };
  
  const variantClasses = variants[variant] || variants.default;
  
  return (
    <div 
      className={`${variantClasses} rounded-xl p-6 ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;