'use client';

import React, {useState} from 'react';
import Image from 'next/image';
import {lightBlueLogo} from '../../../public';
import {Button} from '@/components/ui/button';
import HouseIcon from '@/components/icons/HouseIcon';
import {FiUser} from 'react-icons/fi';
import {LogOut, Settings} from 'lucide-react';
import {TbUsers} from 'react-icons/tb';
import {usePathname, useRouter} from 'next/navigation';
import useGetMe from '@/hooks/auth/useGetMe';
import {Skeleton} from '@/components/ui/skeleton';
import LogoutAlertDialog from '@/components/dashboard/LogoutAlertDialog';

const routes = [
    {
        id: 1,
        name: 'Accueil',
        icon: HouseIcon,
        route: '/dashboard',
    },
    {
        id: 2,
        name: 'Notre communauté',
        icon: TbUsers,
        route: '/dashboard/community',
    },
    {
        id: 3,
        name: 'Paramètres',
        icon: Settings,
        route: '/dashboard/settings',
    },
];

interface SidebarProps {
    isSheet?: boolean;
    closeSheet?: () => void;
}

const Sidebar = ({
                     isSheet = false, closeSheet = () => {
    }
                 }: SidebarProps) => {
    const [isLogoutConfirmOpen, setIsLogoutConfirmOpen] =
        useState<boolean>(false);
    const {isPending, data} = useGetMe();
    const router = useRouter();
    const pathname = usePathname();

    // Derive selectedRoute from pathname instead of using state
    const selectedRoute =
        routes.find((route) => route.route === pathname)?.route || routes[0].route;

    const onRoutePress = (name: string, id?: number) => {
        if (id && id === 2) {
            window.open('https://www.cafe-creme.club/nouvelle-communaute', '_blank');
            return;
        }

        router.push(name);

        if (isSheet) {
            closeSheet();
        }
    };


    return (
        <>
            <LogoutAlertDialog
                open={isLogoutConfirmOpen}
                onClose={() => setIsLogoutConfirmOpen(false)}
            />

            <aside className="h-full flex flex-col w-[17.625rem] bg-[#142057] px-4 pt-9 pb-6 flex-none">
                <div className="flex flex-col gap-4 h-full">
                    <Image
                        src={lightBlueLogo}
                        alt="logo"
                        className="object-center object-cover w-64"
                    />
                    <div className="flex flex-col gap-2 h-full">
                        {routes.map((route) => (
                            <Button
                                key={route.id}
                                className={`flex justify-start items-center gap-3 w-full rounded-[0.375rem] text-[#BCD8FF] font-semibold tracking-tighter bricolage-grotesque cursor-pointer hover:bg-[#697194]/90 ${
                                    selectedRoute === route.route
                                        ? 'bg-[#697194]'
                                        : 'bg-transparent'
                                }`}
                                onClick={() => onRoutePress(route.route, route.id)}
                                aria-label={route.name}
                            >
                                {
                                    <route.icon
                                        width={16}
                                        height={16}
                                        stroke="#BCD8FF"
                                        className="shrink-0"
                                    />
                                }
                                {route.name}
                            </Button>
                        ))}

                        <div className="flex items-center justify-between mt-auto">
                            {isPending ? (
                                <div className="flex flex-col gap-1">
                                    <Skeleton className="h-4 w-24 rounded-md"/>{' '}
                                    {/* name placeholder */}
                                    <Skeleton className="h-4 w-36 rounded-md"/>{' '}
                                    {/* email placeholder */}
                                </div>
                            ) : data ? (
                                <div className="flex flex-col">
                                    <p className="text-[#EEF5FF] font-semibold text-sm">
                                        {data.firstname} {data.lastname}
                                    </p>
                                    <p className="text-[#2970FF] text-sm">{data.email}</p>
                                </div>
                            ) : null}

                            <Button
                                size="icon"
                                variant="ghost"
                                className="text-[#BCD8FF]  hover:text-[#BCD8FF]  hover:bg-[#697194] cursor-pointer"
                                onClick={() => setIsLogoutConfirmOpen(true)}
                            >
                                <LogOut className="size-5"/>
                            </Button>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
