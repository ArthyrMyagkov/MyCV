import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'destructive' | 'outline' | 'secondary' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'icon';
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ variant = 'default', size = 'default', className = '', ...props }, ref) => {

    const variantClasses: Record<string, string> = {
      default: 'bg-blue-500 text-white hover:bg-blue-600',
      destructive: 'bg-red-500 text-white hover:bg-red-600',
      outline: 'border border-gray-300 bg-white hover:bg-gray-100',
      secondary: 'bg-gray-500 text-white hover:bg-gray-600',
      ghost: 'bg-transparent hover:bg-gray-100',
      link: 'text-blue-500 underline hover:text-blue-600',
    };

    const sizeClasses: Record<string, string> = {
      default: 'h-10 px-4',
      sm: 'h-8 px-3',
      lg: 'h-12 px-6',
      icon: 'h-10 w-10',
    };

    return (
      <button
        ref={ref}
        className={`${variantClasses[variant]} ${sizeClasses[size]} rounded-md flex flex-row justify-center items-center cursor-pointer font-medium ${className}`}
        {...props}
      />
    );
  }
);

Button.displayName = 'Button';

export default  Button ;
