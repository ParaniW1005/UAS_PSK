
import api from './api';

export const accountService = {
    getAll: async () => {
        const { data } = await api.get('/accounts');
        return data;
    },
    getById: async (id) => {
        const { data } = await api.get(`/accounts/${id}`);
        return data;
    },
    create: async (account) => {
        const { data } = await api.post('/accounts', account);
        return data;
    },
    update: async (id, account) => {
        const { data } = await api.put(`/accounts/${id}`, account);
        return data;
    },
    delete: async (id) => {
        const { data } = await api.delete(`/accounts/${id}`);
        return data;
    }
};
