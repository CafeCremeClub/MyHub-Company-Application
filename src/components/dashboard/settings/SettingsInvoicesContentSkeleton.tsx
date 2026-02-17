import React from 'react';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import {Skeleton} from '@/components/ui/skeleton';

const SettingsInvoicesContentSkeleton = () => {
    return (
        <div className="flex flex-col gap-4 border border-[#EAECF0] rounded-[0.75rem]">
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
                    {Array.from({length: 5}).map((_, index) => (
                        <TableRow
                            key={index}
                            className={`h-[4.5rem] ${
                                index < 4 ? '!border-b border-b-[#EAECF0]' : ''
                            }`}
                        >
                            <TableCell className="font-medium text-[#101828] text-sm">
                                <Skeleton className="h-4 w-[200px]"/>
                            </TableCell>
                            <TableCell className="text-[#101828] text-sm">
                                <Skeleton className="h-4 w-[120px]"/>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
};

export default SettingsInvoicesContentSkeleton;