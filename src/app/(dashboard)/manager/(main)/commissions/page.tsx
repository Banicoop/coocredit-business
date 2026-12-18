'use client';

import { EmptyState } from '@/components/primitive-ui/card-ui';
import Button from '@/components/primitives/buttons/Button';
import { TextField } from '@/components/primitives/inputs/TextField';
import { Flex, FlexBox, FlexCol, Grid } from '@/components/ui/ui-layout';
import { useGetAllCommissions } from '@/lib/hooks/commisions';
import { Commission } from '@/types/domains/commission.type';
import { Search } from 'lucide-react';
import Link from 'next/link';
import React from 'react';


const statusStyles: Record<string, string> = {
  pending: 'bg-yellow-100 text-yellow-700',
  approved: 'bg-blue-100 text-blue-700',
  paid: 'bg-green-100 text-green-700',
  rejected: 'bg-red-100 text-red-700',
};

const formatAmount = (amount: number) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(amount);

const formatDate = (date: string) =>
  new Date(date).toLocaleDateString('en-NG', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });

const toTitle = (str?: string) =>
  str ? str.charAt(0).toUpperCase() + str.slice(1).toLowerCase() : '';

const formatTaskType = (type: string) =>
  type.replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

const CommissionCard = ({ commission }: { commission: Commission }) => {
  const { user, profile } = commission;

  const agentName = `${toTitle(user?.firstName)} ${toTitle(user?.lastName)}`.trim() || 'Unknown Agent';
  const customerName = `${toTitle(profile?.firstName)} ${toTitle(profile?.lastName)}`.trim() || '—';
  const initials = `${user?.firstName?.[0] ?? ''}${user?.lastName?.[0] ?? ''}`.toUpperCase();

  return (
    <div className='flex flex-col gap-4 rounded-xl border bg-white p-4 shadow-sm'>
      {/* Agent + status */}
      <div className='flex items-center justify-between gap-3'>
        <div className='flex items-center gap-3'>
          {user?.profileImage ? (
            <img
              src={user.profileImage}
              alt={agentName}
              className='h-10 w-10 rounded-full object-cover'
            />
          ) : (
            <div className='flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-sm font-semibold'>
              {initials || '?'}
            </div>
          )}
          <div>
            <p className='text-sm font-semibold leading-tight'>{agentName}</p>
            <p className='text-xs text-gray-500'>{commission.agentId}</p>
          </div>
        </div>

        <span
          className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${
            statusStyles[commission.status] ?? 'bg-gray-100 text-gray-700'
          }`}
        >
          {commission.status}
        </span>
      </div>

      {/* Amount */}
      <div>
        <p className='text-2xl font-bold'>{formatAmount(commission.amount)}</p>
        <p className='text-xs text-gray-500'>
          {commission.rewardPoints} reward points
        </p>
      </div>

      {/* Details */}
      <dl className='grid grid-cols-2 gap-y-2 text-sm'>
        <dt className='text-gray-500'>Type</dt>
        <dd className='text-right font-medium'>{formatTaskType(commission.taskType)}</dd>

        <dt className='text-gray-500'>Customer</dt>
        <dd className='text-right font-medium'>{customerName}</dd>

        <dt className='text-gray-500'>Product</dt>
        <dd className='text-right font-medium capitalize'>{profile?.product ?? '—'}</dd>

        <dt className='text-gray-500'>Loan ID</dt>
        <dd className='truncate text-right font-medium'>{commission.loanId}</dd>

        <dt className='text-gray-500'>Date</dt>
        <dd className='text-right font-medium'>{formatDate(commission.createdAt as string)}</dd>
      </dl>

      {/* <Button variant='tertiary' className='bg-muted border'>Request Withdrawal</Button> */}
    </div>
  );
};

const CommissionSkeleton = () => (
  <div className='h-56 animate-pulse rounded-xl border bg-white' />
);

const AllCommissions = () => {
  const { data, isPending } = useGetAllCommissions() as any;

  const commissions: Commission[] = data?.data?.data ?? [];
  const pagination = data?.data?.pagination;

  if (isPending) {
    return (
      <Grid className='grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {Array.from({ length: 6 }).map((_, i) => (
          <CommissionSkeleton key={i} />
        ))}
      </Grid>
    );
  }

  if (!commissions.length) {
    return (
      <FlexBox className='justify-center'>
        <EmptyState message='No commissions found.'/>
        <Button>Retry</Button>
      </FlexBox>
    );
  }

  return (
    <div className='flex flex-col gap-4'>
      <FlexCol className='gap-6 md:flex-row justify-between'>
        {pagination && (
          <p className='text-sm text-gray-500'>
            Showing {commissions.length} of {pagination.total} commissions
          </p>
        )}
        <Button variant='primary' className=''>
          <Link href='/manager/commissions/withdrawals' className=''>View Withdrawals</Link>
        </Button>
      </FlexCol>

        <TextField variant='primary' startIcon={<Search size={17}/>} placeholder='Search user, agents, customer, etc...' wrapperClassName='w-full'/>

      <Grid className='grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {commissions.map((commission) => (
          <CommissionCard key={commission._id} commission={commission} />
        ))}
      </Grid>
    </div>
  );
};

export default AllCommissions;
