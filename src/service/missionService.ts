import {GetMissionsResponse} from '@/types/mission/GetMissionsResponse';
import {GetMissionsParams} from '@/types/mission/GetMissionsParams';
import axiosInstance from '@/config/axiosInstance';
import {GetMissionsApiResponse} from '@/types/mission/GetMissionsApiResponse';
import {MissionDetails} from '@/types/mission/MissionDetails';
import {MissionStatus} from "@/types/mission/MissionStatus";
import {CreateMissionPayload} from "@/types/mission/CreateMissionPayload";
import {UpdateMissionStatusPayload} from "@/types/mission/UpdateMissionStatusPayload";

export const getMissions = async (
    params?: GetMissionsParams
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
                status: mission.status || MissionStatus.OPEN,
                applications: mission.applications || 0,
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

export const createMission = async (
    payload: CreateMissionPayload
): Promise<void> => {
    try {
        await axiosInstance.post<void>('/missions', payload);
    } catch (error) {
        throw error;
    }
};

export const updateMissionStatus = async (
    payload: UpdateMissionStatusPayload
): Promise<void> => {
    try {
        await axiosInstance.patch<void>(`/missions/update/${payload.id}`, {
            status: payload.status,
        });
    } catch (error) {
        throw error;
    }
};

export const deleteMission = async (missionId: string): Promise<void> => {
    try {
        await axiosInstance.delete(`/missions/${missionId}`);
    } catch (error) {
        throw error;
    }
};