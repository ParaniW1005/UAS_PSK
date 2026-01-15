
import React from 'react';
import { Search } from 'lucide-react';
import { cn } from '../../Utils/Helpers/cn';

const SearchInput = ({ value, onChange, placeholder, className }) => {
    return (
        <div className={cn("relative flex-1 max-w-sm", className)}>
            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                <Search size={18} />
            </span>
            <input
                type="text"
                placeholder={placeholder || "Cari..."}
                className="h-11 w-full rounded-xl border border-gray-100 bg-gray-50 pl-10 text-sm outline-none focus:ring-2 focus:ring-indigo-100 dark:bg-slate-800 dark:border-slate-700 dark:text-gray-200"
                value={value}
                onChange={onChange}
            />
        </div>
    );
};

export default SearchInput;
