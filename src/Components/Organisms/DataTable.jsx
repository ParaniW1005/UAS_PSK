import React, { createContext, useContext } from 'react';
import { cn } from '../../Utils/Helpers/cn';

// Mengubah nama context agar unik
const TabelDataInternal = createContext();

export const DataTable = ({ children, data, isLoading, className }) => {
    return (
        <TabelDataInternal.Provider value={{ data, isLoading }}>
            <div className={cn("w-full overflow-x-auto rounded-3xl border border-slate-200/60 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900", className)}>
                <table className="w-full border-separate border-spacing-0 text-left">
                    {children}
                </table>
            </div>
        </TabelDataInternal.Provider>
    );
};

// Menggabungkan sub-komponen ke dalam properti static untuk struktur yang lebih rapi
DataTable.Header = ({ children, className }) => (
    <thead className={cn("bg-slate-50/80 backdrop-blur-sm dark:bg-slate-800/40", className)}>
        <tr>{children}</tr>
    </thead>
);

DataTable.HeaderCell = ({ children, className }) => (
    <th className={cn("px-5 py-4 text-[11px] font-black uppercase tracking-widest text-slate-400 dark:text-slate-500", className)}>
        {children}
    </th>
);

DataTable.Body = ({ children, renderRow, emptyMessage = "Data tidak ditemukan" }) => {
    const { data, isLoading } = useContext(TabelDataInternal);

    // Modifikasi tampilan loading (menggunakan baris yang lebih variatif)
    if (isLoading) {
        return (
            <tbody>
                {[...Array(4)].map((_, i) => (
                    <tr key={i} className="opacity-40">
                        <td colSpan={12} className="px-5 py-5">
                            <div className="flex gap-4">
                                <div className="h-4 w-1/4 animate-pulse rounded-full bg-slate-100 dark:bg-slate-800"></div>
                                <div className="h-4 w-2/4 animate-pulse rounded-full bg-slate-100 dark:bg-slate-800"></div>
                                <div className="h-4 w-1/4 animate-pulse rounded-full bg-slate-100 dark:bg-slate-800"></div>
                            </div>
                        </td>
                    </tr>
                ))}
            </tbody>
        );
    }

    if (!data || data.length === 0) {
        return (
            <tbody>
                <tr>
                    <td colSpan={12} className="px-5 py-16 text-center text-sm font-medium text-slate-400 italic">
                        {emptyMessage}
                    </td>
                </tr>
            </tbody>
        );
    }

    return (
        <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {data.map((item, index) => renderRow(item, index))}
        </tbody>
    );
};

DataTable.Row = ({ children, className, onClick }) => (
    <tr
        onClick={onClick}
        className={cn(
            "group transition-all duration-200 hover:bg-slate-50/50 dark:hover:bg-slate-800/20", 
            onClick && "cursor-pointer",
            className
        )}
    >
        {children}
    </tr>
);

DataTable.Cell = ({ children, className }) => (
    <td className={cn("px-5 py-4 text-sm text-slate-600 dark:text-slate-300", className)}>
        {children}
    </td>
);

export default DataTable;