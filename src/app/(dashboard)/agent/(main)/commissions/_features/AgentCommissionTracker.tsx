'use client';

import Button from '@/components/primitives/buttons/Button';
import { TextField } from '@/components/primitives/inputs/TextField';
import { BasicTable } from '@/components/primitives/tables/BasicTable';
import Typography from '@/components/primitives/Typography';
import { ActionDropdown } from '@/components/ui/ActionDropDown';
import ErrorPage from '@/components/ui/ErrorPage';
import { FlexBox, FlexCol, Grid } from '@/components/ui/ui-layout';
import { formatDate } from '@/helpers/funcs';
import { useDebounce } from '@/hooks/useDebounce';
import { useAgentCommission } from '@/lib/hooks/commisions';
import { Commission } from '@/types/domains/commission.type';
import { Search } from 'lucide-react';
import { useState } from 'react';



// const currencyFormatter = new Intl.NumberFormat('en-NG', {
//   style: 'currency',
//   currency: 'NGN',
// });

// const numberFormatter = new Intl.NumberFormat('en-NG');

function formatTaskType(value?: string) {
  if (value === 'disbursement_commission') return 'Disbursement';
  if (value === 'repayment_commission') return 'Repayment';
  return value?.replaceAll('_', ' ') ?? 'Other';
}

// function SummaryCard({
//   label,
//   value,
//   detail,
// }: {
//   label: string;
//   value: string;
//   detail: string;
// }) {
//   return (
//     <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
//       <p className="text-sm font-medium text-slate-500">{label}</p>
//       <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
//         {value}
//       </p>
//       <p className="mt-1 text-sm text-slate-500">{detail}</p>
//     </div>
//   );
// }

const CommissionSkeleton = () => (
  <div className='h-56 animate-pulse rounded-xl border bg-white' />
);

const AgentCommissionTracker =  () => {

    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const debouncedSearch = useDebounce(search);

    const { data, isLoading, isFetching, isPending, isError, error, refetch } = useAgentCommission({
        page,
        search: debouncedSearch,
    }) as any;

  // Adjust this line if your API wraps the array one level deeper.
  const commissions: Commission[] = data?.data ?? []
  const pagination = data?.pagination

  const handlePageChange = (page: number) => {
    setPage(page)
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
            <Typography variant='small' color='active' className='capitalize'>{val}</Typography>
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
        render: (_id: string, row: any) => (
            <ActionDropdown 
                actions={[
                    {
                        label: 'Request Withdrawal',
                        variant: 'primary',
                        icon: ''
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

    // const totalAmount = commissions.reduce(
    //     (sum, commission) => sum + commission.amount,
    //     0,
    // );

    // const totalPoints = commissions.reduce(
    //     (sum, commission) => sum + commission.rewardPoints,
    //     0,
    // );

    // const pendingAmount = commissions
    //     .filter((commission) => commission.status.toLowerCase() === 'pending')
    //     .reduce((sum, commission) => sum + commission.amount, 0);

    // const disbursementCount = commissions.filter(
    //     (commission) => commission.taskType === 'disbursement_commission',
    // ).length;

    // const repaymentCount = commissions.filter(
    //     (commission) => commission.taskType === 'repayment_commission',
    // ).length;

  return (
    <Grid className="gap-6">
        
        {/* <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <SummaryCard
                label="Total commission"
                value={currencyFormatter.format(totalAmount)}
                detail={`${commissions.length} commission records`}
            />
            <SummaryCard
                label="Pending commission"
                value={currencyFormatter.format(pendingAmount)}
                detail="Awaiting payment"
            />
            <SummaryCard
                label="Reward points"
                value={numberFormatter.format(totalPoints)}
                detail="Points earned across all records"
            />
            <SummaryCard
                label="Commission activity"
                value={numberFormatter.format(commissions.length)}
                detail={`${disbursementCount} disbursements · ${repaymentCount} repayments`}
            />
        </section> */}

        <BasicTable 
            title={<CommissionTitle/>}
            // description='Track earnings from loan disbursements and repayments.'
            data={commissions} columns={colums} 
            loading={isLoading || isFetching}
            paginationMeta={pagination}
            onPageChange={handlePageChange}
            pagination
            emptyMessage='No available commission'
        />

    </Grid>
  );
};

export default AgentCommissionTracker;

