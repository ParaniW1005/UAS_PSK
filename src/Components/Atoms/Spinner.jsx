
import React from 'react';
import { cn } from '../../Utils/Helpers/cn';

const Spinner = ({ className, size = 'md' }) => {
    const sizeClasses = {
        sm: 'h-4 w-4 border-2',
        md: 'h-8 w-8 border-3',
        lg: 'h-12 w-12 border-4'
    };

    return (
        <div className={cn(
            "animate-spin rounded-full border-indigo-500 border-t-transparent",
            sizeClasses[size],
            className
        )}></div>
    );
};

export default Spinner;
