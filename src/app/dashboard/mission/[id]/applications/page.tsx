import React, {use} from 'react';
import ApplicationsContent from '@/components/dashboard/applications/ApplicationsContent';
import SubscriptionLockWrapper from "@/components/dashboard/SubscriptionLockWrapper";

interface MissionApplicationsPageProps {
    params: Promise<{
        id: string;
    }>;
}

const MissionApplicationsPage = ({params}: MissionApplicationsPageProps) => {
    const {id} = use(params);

    return (
        <SubscriptionLockWrapper>
            <ApplicationsContent id={id}/>
        </SubscriptionLockWrapper>
    );
};

export default MissionApplicationsPage;
