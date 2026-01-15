
import React from 'react';

const PageHeader = ({ title, subtitle }) => {
    return (
        <div className="mb-6">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{title}</h1>
            {subtitle && <p className="text-sm text-gray-500">{subtitle}</p>}
        </div>
    );
};

export default PageHeader;
