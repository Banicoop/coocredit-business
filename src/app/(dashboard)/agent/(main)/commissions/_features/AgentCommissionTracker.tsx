'use client';

import Button from '@/components/primitives/buttons/Button';
import { TextField } from '@/components/primitives/inputs/TextField';
import { BasicTable } from '@/components/primitives/tables/BasicTable';
import Typography from '@/components/primitives/Typography';
import { ActionDropdown } from '@/components/ui/ActionDropDown';
import ErrorPage from '@/components/ui/ErrorPage';
import { FlexBox, FlexCol, Grid } from '@/components/ui/ui-layout';
import { formatDate, formatTaskType } from '@/helpers/funcs';
import { useDebounce } from '@/hooks/useDebounce';
import { useAgentCommission } from '@/lib/hooks/commisions';
import { Commission } from '@/types/domains/commission.type';
import { CircleCheck, Search } from 'lucide-react';
import { useState } from 'react';
import CommissionWithdrawalModal from './CommissionWithdrawalModal';
import { CommissionSkeleton, commissionStatusStyles } from '@/components/ui/commissions/WithdrawalCards';



const AgentCommissionTracker =  () => {

    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const [open, setOpen] = useState(false);
    const [commission, setCommission] = useState<Commission | null>(null);

    const debouncedSearch = useDebounce(search);

    const { data, isLoading, isFetching, isPending, isError, error, refetch } = useAgentCommission({ page, search: debouncedSearch }) as any;

  // Adjust this line if your API wraps the array one level deeper.
  const commissions: Commission[] = data?.data ?? []
  const pagination = data?.pagination

  const handlePageChange = (page: number) => {
    setPage(page)
  }

  const handleSelectCommission = (item: Commission | null) => {
    setOpen(true);
    setCommission(item)
  }


  if(isPending) return(
     <Grid className='grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {Array.from({ length: 6 }).map((_, i) => (
            <CommissionSkeleton key={i} />
        ))}
    </Grid>
  )

  if(isError && error) return(
    <FlexBox className='p-4 flex-col gap-6'>
        <ErrorPage label={error?.message}/>
        <Button onClick={refetch} className='w-1/2 mx-auto'>Retry</Button>
    </FlexBox>
  )

  const colums = [
    {
        key: 'profile',
        title: 'Customer',
        render: (val: any) => (
            <Typography variant='small'>{val?.firstName} {val?.lastName}</Typography>
        )
    },
    { 
        key: 'taskType', 
        title: 'Type',
        render: (val: string) => (
            <Typography variant='small' color='active' className='capitalize'>{formatTaskType(val)}</Typography>
        )
    },
    { key: 'rewardPoints', title: 'Points' },
    { 
        key: 'calculatedAt', 
        title: 'Calculated',
        render: (val: string) => (
            <Typography variant='small' color='active' className='capitalize'>{formatDate(val)}</Typography>
        )
    },
    { key: 'status', 
        title: 'Status',
        render: (val: string) => (
            <span className={`inline-flex rounded-md px-3 py-1 text-xs font-medium capitalize ${
              commissionStatusStyles[val] ?? 'bg-gray-100 text-gray-700'
            }`}
          >
            {val}
          </span>
        )
    },
    { 
        key: 'payable', 
        title: 'Payable',
          render: (val: string) => (
            <Typography variant='small' color='active' className='capitalize'>{val ?? '-'}</Typography>
        )
    },
    {
        key: '',
        title: 'Action',
        render: (_id: string, row: Commission) => (
            <ActionDropdown 
                actions={[
                    {
                        label: 'Request Withdrawal',
                        variant: 'primary',
                        icon: CircleCheck,
                        onClick: () => handleSelectCommission(row)
                    }
                ]}
            />
        )
    }
  ]

  const CommissionTitle = () => (
    <FlexCol className='gap-4'>
        <Typography>Commission History</Typography>
        <Typography variant='small' color='primary'>Track earnings from loan disbursements and repayments.</Typography>
        <TextField startIcon={<Search size={17}/>} placeholder='Search user, agent, commission, etc...'  value={search}
        onChange={(e) => {
          setSearch(e.target.value);
          setPage(1); // go back to page 1 on a new search
        }}/>
    </FlexCol>
  )

  return (
    <>
      <BasicTable 
          title={<CommissionTitle/>}
          data={commissions} columns={colums} 
          loading={isLoading || isFetching}
          paginationMeta={pagination}
          onPageChange={handlePageChange}
          pagination
          emptyMessage='No available commission'
      />

    {commission && <CommissionWithdrawalModal open={open} setOpen={setOpen} commission={commission}/>}
    </>
  );
};

export default AgentCommissionTracker;

