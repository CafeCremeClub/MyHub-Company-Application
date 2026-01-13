import {AddUserInfoPayload} from '@/types/onboarding/AddUserInfoPayload';
import axiosInstance from '@/config/axiosInstance';
import {AddProfilePayload} from '@/types/onboarding/AddProfilePayload';

export const addUserInfo = async (
    payload: AddUserInfoPayload
): Promise<void> => {
    try {
        await axiosInstance.patch<void>('/users/info', payload);
    } catch (error) {
        throw error;
    }
};

export const addUserProfile = async (
    payload: AddProfilePayload
): Promise<void> => {
    try {
        await axiosInstance.post<void>('/companies', payload);
    } catch (error) {
        throw error;
    }
};
