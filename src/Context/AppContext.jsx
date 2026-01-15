
import React, { createContext, useContext, useState, useEffect } from 'react';
import { usePreferences, useUpdatePreferences } from '../Hooks/usePreferences';
import { useUserProfile, useUpdateProfile } from '../Hooks/useAuth';

const AppContext = createContext();

export const AppProvider = ({ children }) => {
    // Auth state from localStorage (initial)
    const [userId, setUserId] = useState(() => {
        const saved = localStorage.getItem('app_user_profile');
        return saved ? JSON.parse(saved).id : null;
    });

    // Fetch full profile from API if userId exists
    const { data: serverUser, isLoading: isUserLoading } = useUserProfile(userId);
    const { data: preferences, isLoading: isPrefsLoading } = usePreferences();

    const updatePrefsMutation = useUpdatePreferences();
    const profileMutation = useUpdateProfile();

    const [user, setUser] = useState(() => {
        const saved = localStorage.getItem('app_user_profile');
        return saved ? JSON.parse(saved) : null;
    });

    // Sync state when server data arrives
    useEffect(() => {
        if (serverUser) {
            setUser(serverUser);
            localStorage.setItem('app_user_profile', JSON.stringify(serverUser));
        }
    }, [serverUser]);

    // Dark Mode Effect
    useEffect(() => {
        if (preferences) {
            const isDark = preferences.darkMode;
            document.documentElement.classList.toggle('dark', isDark);
            document.body.classList.toggle('dark', isDark);
        }
    }, [preferences]);

    const login = (userData) => {
        localStorage.setItem('isLoggedIn', 'true');
        localStorage.setItem('app_user_profile', JSON.stringify(userData));
        setUserId(userData.id);
        setUser(userData);
    };

    const logout = () => {
        localStorage.removeItem('isLoggedIn');
        localStorage.removeItem('app_user_profile');
        setUserId(null);
        setUser(null);
    };

    const refreshUser = () => {
        const saved = localStorage.getItem('app_user_profile');
        if (saved) {
            const userData = JSON.parse(saved);
            setUserId(userData.id);
            setUser(userData);
        }
    };

    const updateProfile = async (data) => {
        try {
            await profileMutation.mutateAsync({ id: user.id, ...data });
        } catch (error) {
            console.error("Failed to update profile", error);
        }
    };

    const toggleDarkMode = () => {
        if (preferences) {
            updatePrefsMutation.mutate({ darkMode: !preferences.darkMode });
        }
    };

    const updateSettings = (newSettings) => {
        updatePrefsMutation.mutate(newSettings);
    };

    return (
        <AppContext.Provider value={{
            user,
            userId,
            settings: preferences || {},
            isLoading: isPrefsLoading || (userId && isUserLoading),
            login,
            logout,
            refreshUser,
            updateProfile,
            toggleDarkMode,
            updateSettings,
            isUpdatingSettings: updatePrefsMutation.isPending || profileMutation.isPending
        }}>
            {children}
        </AppContext.Provider>
    );
};

export const useAppContext = () => {
    const context = useContext(AppContext);
    if (!context) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
};
