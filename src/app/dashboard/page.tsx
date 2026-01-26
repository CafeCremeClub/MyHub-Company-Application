import React from 'react';
import MissionPageContent from '@/components/dashboard/mission/MissionPageContent';
import SubscriptionLockWrapper from "@/components/dashboard/SubscriptionLockWrapper";

const DashboardPage = () => {
    return (
        <SubscriptionLockWrapper>
            <MissionPageContent/>
        </SubscriptionLockWrapper>
    );
};

export default DashboardPage;
