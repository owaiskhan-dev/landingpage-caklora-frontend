
import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'outline' | 'ghost';
  className?: string;
  type?: 'button' | 'submit' | 'reset';
}

const Button: React.FC<ButtonProps> = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  className = '', 
  type = 'button' 
}) => {
  const baseStyles = "px-8 py-3 rounded-full font-medium transition-all duration-300 transform hover:scale-105 active:scale-95 text-sm tracking-wider uppercase";
  
  const variants = {
    primary: "bg-chocolate text-white hover:bg-opacity-90 shadow-lg",
    outline: "border-2 border-gold text-chocolate hover:bg-gold hover:text-white",
    ghost: "text-chocolate hover:bg-chocolate hover:text-white"
  };

  return (
    <button 
      type={type}
      onClick={onClick} 
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

export default Button;
