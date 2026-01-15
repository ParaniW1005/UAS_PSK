
import api from './api';

export const transactionService = {
    getAll: async () => {
        const { data } = await api.get('/transactions');
        return data;
    },
    getById: async (id) => {
        const { data } = await api.get(`/transactions/${id}`);
        return data;
    },
    create: async (transaction) => {
        const { data } = await api.post('/transactions', transaction);
        return data;
    }
};
