
import { useQuery } from '@tanstack/react-query';
import { transactionService } from '../Services/transactionService';
import { delay } from '../Services/api';

export const useTransactions = (filters = {}) => {
    return useQuery({
        queryKey: ['transactions', filters],
        queryFn: async () => {
            await delay(500);
            const data = await transactionService.getAll();

            let filteredData = [...data];

            if (filters.status) filteredData = filteredData.filter(t => t.status === filters.status);
            if (filters.recipientAccount) filteredData = filteredData.filter(t => t.recipientAccount === filters.recipientAccount);
            if (filters.search) {
                const s = filters.search.toLowerCase();
                filteredData = filteredData.filter(t =>
                    t.recipient.toLowerCase().includes(s) ||
                    t.recipientAccount.includes(s) ||
                    (t.notes && t.notes.toLowerCase().includes(s))
                );
            }
            if (filters.dateRange?.from && filters.dateRange?.to) {
                filteredData = filteredData.filter(t => {
                    const d = new Date(t.date);
                    return d >= new Date(filters.dateRange.from) && d <= new Date(filters.dateRange.to);
                });
            }
            if (filters.minAmount) filteredData = filteredData.filter(t => t.amount >= Number(filters.minAmount));
            if (filters.maxAmount) filteredData = filteredData.filter(t => t.amount <= Number(filters.maxAmount));

            return filteredData.sort((a, b) => new Date(b.date) - new Date(a.date));
        }
    });
};
