"use client";

import React from 'react';
import {Euro} from "lucide-react";
import PaymentFormSection from "@/components/dashboard/settings/PaymentFormSection";
import {useRouter} from "next/navigation";
import {toast} from "sonner";
import {deleteCookieByName} from "@/app/actions/deleteCookieByName";

const OnboardingStepThree = () => {

    const router = useRouter();


    const handlePaymentSuccess = async () => {
        await deleteCookieByName('should-complete-profile-info');
        await deleteCookieByName('should-complete-onboarding');

        router.push('/dashboard');
    }

    return (
        <div className="z-10 flex flex-col items-center gap-8 w-full sm:w-[22.5rem]">
            <div
                className="flex justify-center items-center size-12 rounded-[0.625rem] border shadow shadow-[#1018280D] border-[#EAECF0] bg-white">
                <Euro className="size-6 text-[#344054]"/>
            </div>
            <div className="flex flex-col items-center gap-3">
                <p className="text-2xl font-semibold tracking-tighter bricolage-grotesque text-center">
                    Paiement
                </p>
                <p className="text-center text-[#475467]">
                    Finalisez votre inscription en ajoutant un moyen de paiement sécurisé
                </p>
            </div>

            <PaymentFormSection
                onPaymentSuccess={handlePaymentSuccess}
            />
        </div>
    );
};

export default OnboardingStepThree;