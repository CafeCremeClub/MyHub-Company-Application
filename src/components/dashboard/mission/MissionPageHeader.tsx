'use client';

import React from 'react';
import {ChevronRight, Plus} from 'lucide-react';
import HouseIcon from '@/components/icons/HouseIcon';
import useGetMe from '@/hooks/auth/useGetMe';
import {Skeleton} from '@/components/ui/skeleton';
import CustomButton from "@/components/custom/CustomButton";
import CreateNewMissionDialog from "@/components/dashboard/mission/CreateNewMission";


const MissionPageHeader = () => {
    const {isPending, data} = useGetMe();

    const [isAddNewMissionDialogOpen, setIsAddNewMissionDialogOpen] = React.useState<boolean>(false);

    return (
        <>
            <CreateNewMissionDialog
                isOpen={isAddNewMissionDialogOpen}
                onClose={() => setIsAddNewMissionDialogOpen(false)}
            />
            <div className="flex flex-col gap-6 w-full">
                <div className="flex lg:flex-row flex-col gap-4">
                    <div className="flex flex-col gap-5">
                        <div className="flex items-center gap-3">
                            <HouseIcon stroke="#667085" className="shrink-0 size-7"/>
                            <ChevronRight className="text-[#D0D5DD] size-5"/>
                        </div>
                        <div className="flex flex-col gap-1">
                            <div className="font-semibold tracking-tighter text-4xl text-[#1734B6] bricolage-grotesque">
                                {isPending ? (
                                    <Skeleton className="h-7 w-28 bg-gray-200"/>
                                ) : data ? (
                                    `Bienvenue, ${data.firstname} ${data.lastname}`
                                ) : (
                                    'Bienvenue, Utilisateur'
                                )}
                            </div>
                            <p className="text-[#475467]">
                                Trouvez la mission qu’il vous faut grâce à la force de la
                                communauté.
                            </p>
                        </div>
                    </div>
                    <CustomButton
                        icon={<Plus className="flex-none size-4"/>}
                        onClick={() => setIsAddNewMissionDialogOpen(true)}
                        className="ms-auto"
                    >
                        Créer une nouvelle mission
                    </CustomButton>
                </div>
            </div>
        </>
    );
};

export default MissionPageHeader;
