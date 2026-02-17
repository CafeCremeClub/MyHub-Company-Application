import {AddPaymentMethodBody} from "@/types/settings/payment/AddPaymentMethodBody";
import axiosInstance from "@/config/axiosInstance";
import {GetCurrentSubscriptionResponse} from "@/types/settings/payment/GetCurrentSubscriptionResponse";
import {GetInvoicesResponse} from "@/types/settings/payment/GetInvoicesResponse";
import {GetInvoicesParams} from "@/types/settings/payment/GetInvoicesParams";

export const getCurrentSubscription = async (): Promise<GetCurrentSubscriptionResponse> => {
    try {
        const response = await axiosInstance.get<GetCurrentSubscriptionResponse>("/subscriptions");
        return response.data;
    } catch (error) {
        throw error;
    }
}

export const addPaymentMethod = async (payload: AddPaymentMethodBody): Promise<void> => {
    try {
        await axiosInstance.post<void>("/subscriptions/payment", payload);
    } catch (error) {
        throw error;
    }
}

export const createSubscription = async (): Promise<void> => {
    try {
        await axiosInstance.post<void>("/subscriptions/subscribe");
    } catch (error) {
        throw error;
    }
}

export const cancelSubscription = async (): Promise<void> => {
    try {
        await axiosInstance.patch("/subscriptions/cancel");
    } catch (error) {
        throw error;
    }
}

export const getSubscriptionInvoices = async (params?: GetInvoicesParams): Promise<GetInvoicesResponse> => {

    const urlParams = new URLSearchParams();
    if (params) {
        Object.entries(params).forEach(([key, value]) => {
            if (Array.isArray(value)) {
                value.forEach((item) => {
                    if (item) urlParams.append(key, item);
                });
            } else if (value) {
                urlParams.append(key, value);
            }
        });
    }
    const queryString = urlParams.toString();

    try {
        const response = await axiosInstance.get<GetInvoicesResponse>(
            `/subscriptions/invoices${queryString ? `?${queryString}` : ""}`
        );
        return response.data;
    } catch (error) {
        throw error;
    }
}