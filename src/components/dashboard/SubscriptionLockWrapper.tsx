"use client";

import React from 'react';
import useGetCurrentSubscription from "@/hooks/payment/useGetCurrentSubscription";
import CustomButton from "@/components/custom/CustomButton";
import {cn} from "@/lib/utils";
import {Wallet} from "lucide-react";
import {useRouter} from "next/navigation";
import NoDataBox from "@/components/dashboard/NoDataBox";
import MissionPageHeader from "@/components/dashboard/mission/MissionPageHeader";
import LoadingBox from "@/components/dashboard/LoadingBox";

interface SubscriptionLockWrapperProps {
    children: React.ReactNode;
}

const SubscriptionLockWrapper = ({children}: SubscriptionLockWrapperProps) => {

    const {isPending, isError} = useGetCurrentSubscription();
    const router = useRouter();

    const handleSubscribeClick = () => {
        return router.push("/dashboard/settings?tab=payment");
    }

    if (isPending) {
        return (
            <div className="flex justify-center items-center relative w-full h-full">
                <LoadingBox/>
            </div>
        )
    }

    if (isError) {
        return (
            <div className="relative w-full h-full">

                <CustomButton
                    icon={<Wallet/>}
                    className="absolute top-1/2 left-1/2
                               -translate-x-1/2 -translate-y-1/2
                               z-50"
                    onClick={handleSubscribeClick}
                >
                    Souscrire pour débloquer les missions
                </CustomButton>

                <div
                    className={cn(
                        "w-full h-full opacity-80 pointer-events-none select-none blur-xs"
                    )}
                >
                    <div className="flex flex-col gap-8 w-full h-full">
                        <MissionPageHeader/>
                        <NoDataBox message="Aucune mission disponible pour le moment."/>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="relative w-full h-full">
            <div
                className={cn("w-full h-full")}
            >
                {children}
            </div>
        </div>
    );
};

export default SubscriptionLockWrapper;