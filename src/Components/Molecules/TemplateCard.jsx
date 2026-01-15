
import React from 'react';
import Card from '../Atoms/Card';
import { Bookmark } from 'lucide-react';
import { cn } from '../../Utils/Helpers/cn';

const TemplateCard = ({ name, amount, onClick, formatCurrency }) => {
    return (
        <div
            onClick={onClick}
            className="group cursor-pointer rounded-xl border border-gray-100 p-3 hover:border-indigo-500 hover:bg-indigo-50/50 dark:border-slate-800 dark:hover:bg-slate-800/50 transition-all"
        >
            <div className="flex items-center gap-3">
                <div className="rounded-lg bg-gray-100 p-2 text-gray-500 group-hover:bg-indigo-600 group-hover:text-white dark:bg-slate-800 transition-colors">
                    <Bookmark size={18} />
                </div>
                <div>
                    <p className="text-sm font-bold text-gray-900 dark:text-white">{name}</p>
                    <p className="text-[10px] text-gray-500">{formatCurrency ? formatCurrency(amount) : amount}</p>
                </div>
            </div>
        </div>
    );
};

export default TemplateCard;
