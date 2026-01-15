
import React from "react";
import { cn } from "../../Utils/Helpers/cn";

const Input = React.forwardRef(({
    label,
    error,
    icon: Icon,
    className,
    ...props
}, ref) => (
    <div className="w-full">
        {label && (
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5 ml-1">
                {label}
            </label>
        )}
        <div className="relative">
            {Icon && (
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
                    <Icon size={18} />
                </div>
            )}
            <input
                ref={ref}
                className={cn(
                    "w-full rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm transition-all focus:border-indigo-500 focus:ring-2 focus:ring-indigo-200 outline-none disabled:bg-gray-50 dark:bg-slate-900 dark:border-slate-800 dark:text-gray-100 dark:focus:ring-indigo-900/30",
                    Icon && "pl-10",
                    error && "border-red-500 focus:border-red-500 focus:ring-red-200 dark:focus:ring-red-900/30",
                    className
                )}
                {...props}
            />
        </div>
        {error && (
            <p className="mt-1.5 text-xs text-red-500 ml-1">{error}</p>
        )}
    </div>
));

Input.displayName = "Input";

export default Input;
