import {Invoice} from "@/types/settings/payment/Invoice";


export interface GetInvoicesResponse {
    page: number;
    perPage: number;
    total: number;
    data: Invoice[];
}