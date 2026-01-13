import {GetMissionsResponse} from '@/types/mission/GetMissionsResponse';
import {GetMissionsPayload} from '@/types/mission/GetMissionsPayload';
import axiosInstance from '@/config/axiosInstance';
import {GetMissionsApiResponse} from '@/types/mission/GetMissionsApiResponse';
import {MissionDetails} from '@/types/mission/MissionDetails';
import {ApplyForMissionPayload} from '@/types/mission/ApplyForMissionPayload';
import {MissionStatus} from "@/types/mission/MissionStatus";

export const getMissions = async (
    params?: GetMissionsPayload
): Promise<GetMissionsResponse> => {

    const urlParams = new URLSearchParams();
    if (params) {
        Object.entries(params).forEach(([key, value]) => {
            if (Array.isArray(value)) {
                value.forEach((item) => {
                    if (item) urlParams.append(key, item);
                });
            } else if (value) {
                urlParams.append(key, value);
            }
        });
    }
    const queryString = urlParams.toString();

    try {
        const response = await axiosInstance.get<GetMissionsApiResponse>(
            `/missions/company${queryString ? `?${queryString}` : ""}`
        );

        console.log("response data ", response.data);

        return {
            page: response.data.page,
            perPage: response.data.perPage,
            count: response.data.count,
            data: response.data.data.map((mission) => ({
                id: mission.id,
                title: mission.title || '',
                client: mission.client || '',
                tjm: mission.tjm || '',
                skills: mission.skills || [],
                industry: mission.industry || '',
                link: mission.link || '',
                whatsApp: mission.whatsApp || '',
                companyBio: mission.companyBio || '',
                status: mission.status || MissionStatus.OPEN,
                createdAt: mission.createdAt || new Date().toISOString(),
                updatedAt: mission.updatedAt,
                deletedAt: mission.deletedAt || null,
            })),
        };
    } catch (error) {
        throw error;
    }
};

export const getMissionById = async (id: string): Promise<MissionDetails> => {
    try {
        const response = await axiosInstance.get<MissionDetails>(`/missions/${id}`);
        return response.data;
    } catch (error) {
        throw error;
    }
};

export const applyForMission = async (
    payload: ApplyForMissionPayload
): Promise<void> => {
    try {
        await axiosInstance.post(`/applications/apply/${payload.missionId}`, {
            note: payload.note,
        });
    } catch (error) {
        throw error;
    }
};
