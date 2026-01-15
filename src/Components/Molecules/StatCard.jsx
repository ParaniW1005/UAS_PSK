
    import React from 'react';
    import Card from '../Atoms/Card';
    import { cn } from '../../Utils/Helpers/cn';

    const StatCard = ({ title, value, trend, isPositive, icon: Icon, color, showTrend = true, description }) => {
        const colorMap = {
            indigo: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/30 dark:text-indigo-400',
            emerald: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/30 dark:text-emerald-400',
            rose: 'bg-rose-50 text-rose-600 dark:bg-rose-900/30 dark:text-rose-400',
            amber: 'bg-amber-50 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400',
        };

        return (
            <Card className="flex items-center gap-4 transition-all hover:shadow-lg hover:-translate-y-1 duration-300">
                {Icon && (
                    <div className={cn("rounded-2xl p-4", colorMap[color] || colorMap.indigo)}>
                        <Icon size={24} />
                    </div>
                )}
                <div className="flex-1">
                    <p className="text-sm font-medium text-gray-500">{title}</p>
                    <div className="flex items-baseline gap-2">
                        <h4 className="text-xl font-bold text-gray-900 dark:text-white">{value}</h4>
                        {showTrend && trend && (
                            <span className={cn(
                                "text-xs font-bold px-1.5 py-0.5 rounded-lg",
                                isPositive ? "text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20" : "text-rose-500 bg-rose-50 dark:bg-rose-900/20"
                            )}>
                                {trend}
                            </span>
                        )}
                        {description && (
                            <span className="text-xs text-gray-400 font-medium">{description}</span>
                        )}
                    </div>
                </div>
            </Card>
        );
    };

    export default StatCard;
