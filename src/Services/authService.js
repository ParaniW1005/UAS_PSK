
import api from './api';

export const authService = {
    login: async (email, password) => {
        const { data } = await api.get(`/users?email=${email}&password=${password}`);
        return data;
    },
    register: async (userData) => {
        const { data } = await api.post('/users', userData);
        return data;
    },
    getProfile: async (id) => {
        const { data } = await api.get(`/users/${id}`);
        return data;
    },
    updateProfile: async (id, updates) => {
        const { data } = await api.patch(`/users/${id}`, updates);
        return data;
    },
    checkEmail: async (email) => {
        const { data } = await api.get(`/users?email=${email}`);
        return data;
    }
};

export const preferenceService = {
    get: async () => {
        const { data } = await api.get('/stats');
        return data.preferences;
    },
    update: async (newPreferences) => {
        const { data: stats } = await api.get('/stats');
        const updatedStats = { ...stats, preferences: { ...stats.preferences, ...newPreferences } };
        const { data } = await api.put('/stats', updatedStats);
        return data.preferences;
    }
};
