'use client';

import React from 'react';
import Image from 'next/image';
import {logo} from '../../../../public';
import {FiUser} from 'react-icons/fi';
import {TbUsersPlus} from 'react-icons/tb';
import Step from '@/components/auth/onboarding/Step';
import {useSearchParams} from 'next/navigation';
import {Euro} from "lucide-react";

const steps = [
    {
        id: 1,
        title: 'Votre profil',
        description:
            'Complète votre profil pour matcher avec les meilleures offres',
        icon: FiUser,
    },
    {
        id: 2,
        title: "Informations de l\'entreprise",
        description:
            'Ajoute les informations de ton entreprise pour finaliser ton profil',
        icon: TbUsersPlus,
    },
    {
        id: 3,
        title: "Paiement",
        description:
            'Finalise ton inscription en ajoutant un moyen de paiement sécurisé',
        icon: Euro,
    }
];

const OnboardingSidebar = () => {
    const searchParams = useSearchParams();
    const stepParam = searchParams.get('step');
    const currentStep = stepParam ? parseInt(stepParam, 10) : 1;

    return (
        <div className="hidden lg:flex flex-col gap-20 col-span-1 px-8 py-7 bg-[#F9FAFB]">
            <Image
                src={logo}
                alt="logo"
                className="object-center object-cover w-64"
            />

            <div className="flex flex-col gap-1">
                {steps.map((step, index) => (
                    <Step
                        key={step.id}
                        title={step.title}
                        description={step.description}
                        icon={step.icon}
                        isActive={step.id === currentStep}
                        showLine={index < steps.length - 1}
                    />
                ))}
            </div>
        </div>
    );
};

export default OnboardingSidebar;
