
import React from 'react';
import Badge from '../Atoms/Badge';
import { Calendar } from 'lucide-react';

const DashboardHeader = ({ title, subtitle, date }) => {
    return (
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
            <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h1>
                <p className="text-sm text-gray-500">{subtitle}</p>
            </div>
            {date && (
                <div className="flex gap-2">
                    <Badge variant="info" className="px-3 py-1">
                        <Calendar size={14} className="mr-1" />
                        {date}
                    </Badge>
                </div>
            )}
        </div>
    );
};

export default DashboardHeader;
