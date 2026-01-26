import React, {use} from 'react';
import MissionDetailsPageContent from '@/components/dashboard/mission/MissionDetailsPageContent';
import SubscriptionLockWrapper from "@/components/dashboard/SubscriptionLockWrapper";

interface MissionDetailsPageProps {
    params: Promise<{
        id: string;
    }>;
}

const MissionDetailsPage = ({params}: MissionDetailsPageProps) => {
    const {id} = use(params);

    return (
        <SubscriptionLockWrapper>
            <MissionDetailsPageContent id={id}/>
        </SubscriptionLockWrapper>
    );
};

export default MissionDetailsPage;
