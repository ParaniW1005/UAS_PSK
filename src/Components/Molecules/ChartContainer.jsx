
import React from 'react';
import Card from '../Atoms/Card';
import { cn } from '../../Utils/Helpers/cn';

const ChartContainer = ({ title, subtitle, children, className }) => {
    return (
        <Card className={cn("overflow-hidden", className)}>
            <div className="mb-6">
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">{title}</h3>
                {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
            </div>
            <div className="h-80 w-full">
                {children}
            </div>
        </Card>
    );
};

export default ChartContainer;
