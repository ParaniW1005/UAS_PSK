
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { preferenceService } from '../Services/authService';

export const usePreferences = () => {
    return useQuery({
        queryKey: ['preferences'],
        queryFn: async () => {
            return await preferenceService.get();
        }
    });
};

export const useUpdatePreferences = () => {
    const queryClient = useQueryClient();
    return useMutation({
        mutationFn: async (newPreferences) => {
            return await preferenceService.update(newPreferences);
        },
        onSuccess: (data) => {
            queryClient.setQueryData(['preferences'], data);
        }
    });
};
