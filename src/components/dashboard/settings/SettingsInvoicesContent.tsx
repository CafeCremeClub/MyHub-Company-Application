import React, {useState} from 'react';
import useGetSubscriptionInvoices from "@/hooks/payment/useGetSubscriptionInvoices";
import SettingsInvoicesContentSkeleton from "@/components/dashboard/settings/SettingsInvoicesContentSkeleton";
import ErrorBox from "@/components/dashboard/ErrorBox";
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import NoDataBox from "@/components/dashboard/NoDataBox";
import PaginationControls from "@/components/dashboard/PaginationControls";
import {DEFAULT_PAGE_SIZE} from "@/hooks/payment/useGetSubscriptionInvoices";
import {ExternalLink} from "lucide-react";

const SettingsInvoicesContent = () => {

    const [page, setPage] = useState<number>(1);

    const {
        isPending,
        isError,
        data
    } = useGetSubscriptionInvoices({
        page
    });

    if (isPending) {
        return <SettingsInvoicesContentSkeleton/>
    }

    if (isError) {
        return (
            <ErrorBox
                message="Une erreur est survenue lors du chargement de vos factures. Veuillez réessayer plus tard."
            />
        );
    }

    return (
        <div className="flex flex-col gap-4 h-full">
            {data && data.data.length > 0 ? (
                <>
                    <div className="border border-[#EAECF0] rounded-[0.75rem]">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead className="text-xs font-medium text-[#475467] min-w-40">
                                        Numéro de facture
                                    </TableHead>
                                    <TableHead className="text-xs font-medium text-[#475467] min-w-40">
                                        Lien
                                    </TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {data.data.map((invoice, index) => (
                                    <TableRow
                                        key={invoice.id}
                                        className={`h-[4.5rem] ${
                                            index < data.data.length - 1
                                                ? '!border-b border-b-[#EAECF0]'
                                                : ''
                                        }`}
                                    >
                                        <TableCell className="font-medium text-[#101828] text-sm">
                                            {invoice.id}
                                        </TableCell>
                                        <TableCell className="text-[#101828] text-sm">
                                            <a
                                                href={invoice.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-[#155EEF] hover:text-[#004EEB] transition-colors"
                                            >
                                                Télécharger
                                                <ExternalLink className="size-4"/>
                                            </a>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                    <PaginationControls
                        currentPage={page}
                        totalCount={data.total}
                        perPage={DEFAULT_PAGE_SIZE}
                        onPageChange={setPage}
                    />
                </>
            ) : (
                <NoDataBox message="Aucune facture disponible pour le moment."/>
            )}
        </div>
    );
};

export default SettingsInvoicesContent;