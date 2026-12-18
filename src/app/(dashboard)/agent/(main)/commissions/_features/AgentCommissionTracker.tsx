'use client';

import { EmptyState } from '@/components/primitive-ui/card-ui';
import Button from '@/components/primitives/buttons/Button';
import { BasicTable } from '@/components/primitives/tables/BasicTable';
import Typography from '@/components/primitives/Typography';
import { ActionDropdown } from '@/components/ui/ActionDropDown';
import { PageHeader } from '@/components/ui/PageHeader';
import { Grid } from '@/components/ui/ui-layout';
import { formatDate } from '@/helpers/funcs';
import { useDebounce } from '@/hooks/useDebounce';
import { useAgentCommission } from '@/lib/hooks/commisions';
import { Commission } from '@/types/domains/commission.type';
import { useState } from 'react';



const currencyFormatter = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
});

const numberFormatter = new Intl.NumberFormat('en-NG');

function formatTaskType(value?: string) {
  if (value === 'disbursement_commission') return 'Disbursement';
  if (value === 'repayment_commission') return 'Repayment';
  return value?.replaceAll('_', ' ') ?? 'Other';
}

function getCustomerName(profile?: Commission['profile']) {
  const name = [
    profile?.firstName,
    profile?.lastName ?? profile?.LastName,
  ]
    .filter(Boolean)
    .join(' ');

  return name || 'Unknown customer';
}

function SummaryCard({
  label,
  value,
  detail,
}: {
  label: string;
  value: string;
  detail: string;
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">
        {value}
      </p>
      <p className="mt-1 text-sm text-slate-500">{detail}</p>
    </div>
  );
}

const CommissionSkeleton = () => (
  <div className='h-56 animate-pulse rounded-xl border bg-white' />
);

const AgentCommissionTracker =  () => {

    const [page, setPage] = useState(1);
    const [search, setSearch] = useState('');
    const debouncedSearch = useDebounce(search);

    const { data, isLoading, isFetching, isPending, isError, error } = useAgentCommission({
        page,
        search: debouncedSearch,
    }) as any;

  // Adjust this line if your API wraps the array one level deeper.
  const commissions: Commission[] = data?.data ?? []
  const pagination = data?.pagination

  console.log('pagination:', pagination)

  if(isPending) return(
     <Grid className='grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {Array.from({ length: 6 }).map((_, i) => (
            <CommissionSkeleton key={i} />
        ))}
    </Grid>
  )

  if(isError && error) return(
    <Grid className='p-4'>
        <EmptyState message={error?.message}/>
        <Button>Retry</Button>
    </Grid>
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
                        icon: ''
                    }
                ]}
            />
        )
    }
  ]


//   const totalAmount = commissions.reduce(
//     (sum, commission) => sum + commission.amount,
//     0,
//   );

//   const totalPoints = commissions.reduce(
//     (sum, commission) => sum + commission.rewardPoints,
//     0,
//   );

//   const pendingAmount = commissions
//     .filter((commission) => commission.status.toLowerCase() === 'pending')
//     .reduce((sum, commission) => sum + commission.amount, 0);

//   const disbursementCount = commissions.filter(
//     (commission) => commission.taskType === 'disbursement_commission',
//   ).length;

//   const repaymentCount = commissions.filter(
//     (commission) => commission.taskType === 'repayment_commission',
//   ).length;

  return (
    <Grid className="gap-6">
      {/* <PageHeader title="Commission Tracker" /> */}

      <BasicTable 
        data={commissions} columns={colums} 
        loading={isLoading || isFetching}
        pagination
        emptyMessage='No available commission'
      />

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


      {/* <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="text-lg font-semibold text-slate-900">
            Commission history
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Track earnings from loan disbursements and repayments.
          </p>
        </div> */}

        {/* {commissions.length === 0 ? (
          <div className="px-5 py-16 text-center">
            <h3 className="font-medium text-slate-900">
              No commissions yet
            </h3>
            <p className="mt-1 text-sm text-slate-500">
              Your commission records will appear here.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-237.5 text-left text-sm">
              <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th scope="col" className="px-5 py-3">Customer</th>
                  <th scope="col" className="px-5 py-3">Type</th>
                  <th scope="col" className="px-5 py-3">Amount</th>
                  <th scope="col" className="px-5 py-3">Points</th>
                  <th scope="col" className="px-5 py-3">Calculated</th>
                  <th scope="col" className="px-5 py-3">Payable</th>
                  <th scope="col" className="px-5 py-3">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {commissions.map((commission) => {
                  const isPending =
                    commission.status.toLowerCase() === 'pending';

                  return (
                    <tr key={commission._id} className="hover:bg-slate-50/70">
                      <td className="px-5 py-4">
                        <p className="font-medium text-slate-900">
                          {getCustomerName(commission.profile)}
                        </p>
                        <p className="mt-0.5 capitalize text-slate-500">
                          {commission.profile?.product ?? 'Product unavailable'}
                        </p>
                      </td>

                      <td className="px-5 py-4 text-slate-700">
                        {formatTaskType(commission.taskType)}
                      </td>

                      <td className="px-5 py-4 font-semibold text-slate-900">
                        {currencyFormatter.format(commission.amount)}
                      </td>

                      <td className="px-5 py-4 text-slate-700">
                        {numberFormatter.format(commission?.rewardPoints)}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {formatDate(commission?.calculatedAt as Date)}
                      </td>

                      <td className="px-5 py-4 text-slate-600">
                        {formatDate(commission?.payableAt as Date)}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium capitalize ${
                            isPending
                              ? 'bg-amber-50 text-amber-700'
                              : 'bg-emerald-50 text-emerald-700'
                          }`}
                        >
                          {commission?.status}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )} */}
      {/* </section> */}
    </Grid>
  );
};

export default AgentCommissionTracker;

