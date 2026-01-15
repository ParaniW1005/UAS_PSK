
import React from 'react';
import { cn } from '../../Utils/Helpers/cn';

const Card = ({ children, className, hoverable = false }) => {
    return (
        <div className={cn(
            'bg-white dark:bg-slate-900 border border-gray-100 dark:border-slate-800 rounded-2xl p-5 transition-all duration-300',
            hoverable && 'hover:shadow-lg hover:-translate-y-1',
            className
        )}>
            {children}
        </div>
    );
};

export default Card;
