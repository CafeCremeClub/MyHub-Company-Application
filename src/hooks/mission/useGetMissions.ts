import {useQuery} from "@tanstack/react-query";
import {GetMissionsPayload} from '@/types/mission/GetMissionsPayload';
import {getMissions} from '@/service/missionService';

const DEFAULT_PAGE: number = 1;
export const GET_MISSIONS_DEFAULT_PER_PAGE: number = 10;


const useGetMissions = (params?: GetMissionsPayload) => {

    const mergedParams: GetMissionsPayload = {
        page: params?.page ?? DEFAULT_PAGE,
        perPage: params?.perPage ?? GET_MISSIONS_DEFAULT_PER_PAGE,
        title: params?.title ?? undefined,
        skills: params?.skills ?? undefined,
    }

    return useQuery({
        queryKey: ["get-missions", mergedParams.page, mergedParams.perPage, mergedParams.title, mergedParams.skills],
        queryFn: async () => await getMissions(mergedParams),
        retry: 0,
        refetchOnMount: false,
        refetchInterval: false
    })

}

export default useGetMissions;