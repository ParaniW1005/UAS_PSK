
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import api, { delay } from '../Services/api';
import { format } from 'date-fns';

export const useTransferTemplates = () => {
    return useQuery({
        queryKey: ['transferTemplates'],
        queryFn: async () => {
            await delay(300);
            const { data } = await api.get('/templates');
            return data;
        }
    });
};

export const useAddTransferTemplate = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (newTemplate) => {
            const { data } = await api.post('/templates', { ...newTemplate, id: Date.now().toString() });
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['transferTemplates'] });
        }
    });
};

export const useTransfer = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (transferData) => {
            await delay(1000);
            const newTx = {
                id: Date.now().toString(),
                date: format(new Date(), 'yyyy-MM-dd HH:mm:ss'),
                amount: Number(transferData.amount),
                status: 'Berhasil',
                type: 'Outgoing',
                category: 'Transfer',
                sender: 'My Account',
                recipient: transferData.recipientName,
                recipientAccount: transferData.recipientAccount,
                bank: transferData.bankName,
                notes: transferData.notes || 'Transfer via App'
            };

            const { data } = await api.post('/transactions', newTx);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['transactions'] });
            queryClient.invalidateQueries({ queryKey: ['dashboardStats'] });
        }
    });
};
