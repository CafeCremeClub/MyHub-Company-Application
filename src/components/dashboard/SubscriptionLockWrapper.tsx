"use client";

import React from 'react';
import useGetCurrentSubscription from "@/hooks/payment/useGetCurrentSubscription";
import CustomButton from "@/components/custom/CustomButton";
import {cn} from "@/lib/utils";
import {Wallet} from "lucide-react";
import {useRouter} from "next/navigation";

interface SubscriptionLockWrapperProps {
    children: React.ReactNode;
}

const SubscriptionLockWrapper = ({children}: SubscriptionLockWrapperProps) => {

    const {isError} = useGetCurrentSubscription();
    const router = useRouter();

    const handleSubscribeClick = () => {
        return router.push("/dashboard/settings?tab=payment");
    }

    return (
        <div className="relative w-full h-full">

            {isError && (
                <CustomButton
                    icon={<Wallet/>}
                    className="absolute top-1/2 left-1/2
                               -translate-x-1/2 -translate-y-1/2
                               z-50"
                    onClick={handleSubscribeClick}
                >
                    Souscrire pour débloquer les missions
                </CustomButton>
            )}

            <div
                className={cn(
                    "w-full h-full",
                    isError && "opacity-80 pointer-events-none select-none blur-xs"
                )}
            >
                {children}
            </div>
        </div>
    );
};

export default SubscriptionLockWrapper;