
import React from 'react';
import Card from '../Atoms/Card';
import { cn } from '../../Utils/Helpers/cn';

const BalanceCard = ({ balance, formatCurrency, className }) => {
    return (
        <Card className={cn("bg-indigo-600 text-white", className)}>
            <h3 className="mb-2 font-bold">Saldo Anda</h3>
            <p className="text-sm opacity-80">Saldo lancar yang dapat digunakan.</p>
            <h4 className="mt-4 text-2xl font-black">{formatCurrency(balance)}</h4>
            <div className="mt-6 flex justify-between rounded-xl bg-white/10 p-3">
                <div className="text-center">
                    <p className="text-[10px] uppercase opacity-70">Limit Harian</p>
                    <p className="text-xs font-bold">Rp 50.000.000</p>
                </div>
                <div className="text-center">
                    <p className="text-[10px] uppercase opacity-70">Tersisa</p>
                    <p className="text-xs font-bold">Rp 48.500.000</p>
                </div>
            </div>
        </Card>
    );
};

export default BalanceCard;
