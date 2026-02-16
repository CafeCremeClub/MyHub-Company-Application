import {useQuery} from "@tanstack/react-query";
import {GetInvoicesParams} from "@/types/settings/payment/GetInvoicesParams";
import {getSubscriptionInvoices} from "@/service/paymentService";

export const DEFAULT_PAGE_SIZE = 10;

const useGetSubscriptionInvoices = (params?: GetInvoicesParams) => {


    const mergedParams: GetInvoicesParams = {
        page: params?.page || 1,
        perPage: params?.perPage || DEFAULT_PAGE_SIZE
    }

    return useQuery({
        queryKey: ["get-subscription-invoices", mergedParams.page, mergedParams.perPage],
        queryFn: async () => await getSubscriptionInvoices(mergedParams),
        retry: 0,
        refetchOnMount: false,
        refetchInterval: false
    })

}

export default useGetSubscriptionInvoices;