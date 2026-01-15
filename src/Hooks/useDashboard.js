
import { useQuery } from '@tanstack/react-query';
import { transactionService } from '../Services/transactionService';
import { authService } from '../Services/authService';
import { delay } from '../Services/api';
import { format } from 'date-fns';

export const useDashboardStats = () => {
    return useQuery({
        queryKey: ['dashboardStats'],
        queryFn: async () => {
            await delay(600);
            const [txs, stats] = await Promise.all([
                transactionService.getAll(),
                authService.getProfile("1")
            ]);

            const successfulTxs = txs.filter(t => t.status === 'Berhasil');
            const todayStr = format(new Date(), 'yyyy-MM-dd');

            const totalIncoming = successfulTxs.filter(t => t.type === 'Incoming').reduce((sum, t) => sum + t.amount, 0);
            const totalOutgoing = successfulTxs.filter(t => t.type === 'Outgoing').reduce((sum, t) => sum + t.amount, 0);

            const categories = {};
            successfulTxs.forEach(t => {
                categories[t.category] = (categories[t.category] || 0) + 1;
            });
            const categoryDistribution = Object.keys(categories).map(name => ({ name, value: categories[name] }));

            const sevenDayTrend = Array.from({ length: 7 }).map((_, i) => {
                const date = format(new Date(Date.now() - (6 - i) * 86400000), 'dd MMM');
                const dayTxs = successfulTxs.filter(t => format(new Date(t.date), 'dd MMM') === date);
                return {
                    date,
                    income: dayTxs.filter(t => t.type === 'Incoming').reduce((sum, t) => sum + t.amount, 0),
                    expense: dayTxs.filter(t => t.type === 'Outgoing').reduce((sum, t) => sum + t.amount, 0)
                };
            });

            const recipientCounts = {};
            successfulTxs.filter(t => t.type === 'Outgoing').forEach(t => {
                recipientCounts[t.recipient] = (recipientCounts[t.recipient] || 0) + 1;
            });
            const topRecipients = Object.keys(recipientCounts)
                .map(name => ({ name, count: recipientCounts[name] }))
                .sort((a, b) => b.count - a.count)
                .slice(0, 5);

            return {
                totalBalance: 25450000 + totalIncoming - totalOutgoing,
                todayTransactionsCount: txs.filter(t => t.date.startsWith(todayStr)).length,
                incomingTotal: totalIncoming,
                outgoingTotal: totalOutgoing,
                sevenDayTrend,
                categoryDistribution,
                topRecipients
            };
        }
    });
};
