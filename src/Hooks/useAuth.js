
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authService } from '../Services/authService';

export const useUserProfile = (id) => {
    return useQuery({
        queryKey: ['userProfile', id],
        queryFn: async () => {
            if (!id) return null;
            return await authService.getProfile(id);
        },
        enabled: !!id
    });
};

export const useUpdateProfile = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (updates) => {
            return await authService.updateProfile(updates.id, updates);
        },
        onSuccess: (data) => {
            queryClient.invalidateQueries({ queryKey: ['userProfile', data.id] });
            localStorage.setItem('app_user_profile', JSON.stringify(data));
        }
    });
};

export const useRegister = () => {
    return useMutation({
        mutationFn: async (userData) => {
            const existing = await authService.checkEmail(userData.email);
            if (existing.length > 0) throw new Error('Email sudah terdaftar');

            const newUser = {
                ...userData,
                id: Date.now().toString(),
                avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(userData.name)}&background=6366f1&color=fff`
            };
            return await authService.register(newUser);
        }
    });
};

export const useLogin = () => {
    return useMutation({
        mutationFn: async ({ email, password }) => {
            const data = await authService.login(email, password);
            if (data.length === 0) throw new Error('Email atau password salah');
            return data[0];
        }
    });
};
