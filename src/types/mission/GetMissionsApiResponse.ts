import {MissionStatus} from '@/types/mission/MissionStatus';

export interface GetMissionsApiResponse {
    page: number;
    perPage: number;
    count: number;
    data: {
        id: string;
        createdAt: string;
        updatedAt: string;
        version: number;
        title: string;
        client: string;
        applications: number;
        status: MissionStatus;
    }[];
}
