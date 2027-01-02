'use client';

import ManagersLoanTable from '@/components/tables/ManagersLoanTable';
import { PageHeader } from '@/components/ui/PageHeader';
import { Grid } from '@/components/ui/ui-layout';
import { useDebounce } from '@/hooks/useDebounce';
import { useDownloadLoanReport, useGetAllLoans } from '@/lib/hooks/useLoans';
import { LoanDuration, LoanStatus } from '@/types/domains/loan.types';
import { Download } from 'lucide-react';
import { useState } from 'react';


const LoanApplicationsTab = () => {

  
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [status, setStatus] = useState<LoanStatus | 'all'>('all');
  const [duration, setDuration] = useState<LoanDuration>('all');
  

  const debouncedSearch = useDebounce(search, 500);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');


  const { mutate: downloadReport, isPending: downlPending } = useDownloadLoanReport();

  const { data, isPending, isFetching, isError, error, refetch } = useGetAllLoans({
    search: debouncedSearch || undefined,
    status: status === 'all' ? undefined : status,
    startDate: startDate || undefined,
    endDate: endDate || undefined,
    page,
    duration,
    ...(duration === 'custom'
        ? {
            startDate: startDate || undefined,
            endDate: endDate || undefined,
          }
        : {}),
  });

  const handleStatusChange = (
    value: LoanStatus | 'all'
  ) => {
    setStatus(value);
  };

  const handleSearchChange = (value: string) => {
    setSearch(value);
  };

  const handleDateChange = (
    field: 'startDate' | 'endDate',
    value: string
  ) => {
    if (field === 'startDate') {
      setStartDate(value);
    } else {
      setEndDate(value);
    }

  };

  const handleDurationChange = (value: LoanDuration) => {
    setDuration(value);

    if (value !== 'custom') {
      setStartDate('');
      setEndDate('');
    }
  };

  const resetFilters = () => {
    setSearch('');
    setStatus('all');
    setDuration('all');
    setStartDate('');
    setEndDate('');
    setPage(1)
  };


  return (
    <Grid className='gap-6'>
        <PageHeader
            title='Loan Applications' 
            description='Manage and review incoming enterprise loan requests.'
            actions={[
              {
                label: 'Export Loans',
                icon: <Download size={17}/>,
                onClick: () => downloadReport('xlsx')
              }
            ]}
           />

          <ManagersLoanTable
            data={data?.data ?? []}
            pagination={data?.pagination}
            error={isError ? error.message : undefined}
            isLoading={isPending}
            isFetching={isFetching}
            onPageChange={(page) => {
              setPage(page);
            }}
            onRetry={() => refetch()}
            filters={{
              search,
              status,
              duration,
              startDate,
              endDate,
            }}
            onSearchChange={handleSearchChange}
            onStatusChange={handleStatusChange}
            onDateChange={handleDateChange}
            onResetFilters={resetFilters}
            onDurationChange={handleDurationChange}
          />

    </Grid>
  )
}

export default LoanApplicationsTab;
