
import React from 'react';
import { cn } from '../../Utils/Helpers/cn';

const Avatar = ({ src, alt, size = 'md', className }) => {
    const sizeClasses = {
        sm: 'h-8 w-8',
        md: 'h-10 w-10',
        lg: 'h-16 w-16',
        xl: 'h-24 w-24',
        '2xl': 'h-28 w-28'
    };

    return (
        <img
            src={src}
            alt={alt || "Avatar"}
            className={cn(
                "rounded-full object-cover border-2 border-white shadow-sm dark:border-slate-800",
                sizeClasses[size],
                className
            )}
        />
    );
};

export default Avatar;
