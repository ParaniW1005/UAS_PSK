
import React from 'react';
import { NavLink } from 'react-router-dom';
import { cn } from '../../Utils/Helpers/cn';

const NavMenuItem = ({ to, icon: Icon, label, isOpen }) => {
    return (
        <NavLink
            to={to}
            className={({ isActive }) => cn(
                "flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all duration-200",
                isActive
                    ? "bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-slate-800 dark:hover:text-gray-100"
            )}
        >
            {({ isActive }) => (
                <>
                    <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
                    {isOpen && <span>{label}</span>}
                </>
            )}
        </NavLink>
    );
};

export default NavMenuItem;
