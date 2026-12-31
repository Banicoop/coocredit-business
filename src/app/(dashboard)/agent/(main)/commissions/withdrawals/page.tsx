'use client';

import { BackButton } from '@/components/primitives/buttons/BackButton'
import Typography from '@/components/primitives/Typography';
import { PageHeader } from '@/components/ui/PageHeader'
import { FlexCol, Grid } from '@/components/ui/ui-layout'
import { CommissionSkeleton, WithdrawalCard } from '@/components/ui/xommissions/WithdrawalCards';
import { useUserCommissionWithdrawal } from '@/lib/hooks/commisions'
import { Withdrawal } from '@/types/domains/commission.type';
import React from 'react'



const AgentCommissonWithdrawl = () => {

  const { data, isPending, isLoading, isError, error } = useUserCommissionWithdrawal() as any;

  console.info('data:', data);

  const withdrawals: Withdrawal[] = [data?.data, data?.payload].find(Array.isArray) ?? [];

    if (isLoading || isPending) {
      return(
          <Grid className='grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
            {Array.from({ length: 6 }).map((_, i) => (
              <CommissionSkeleton key={i} />
            ))}
          </Grid>
      )
    }
  
  return (
    <FlexCol className='gap-4'>
      <BackButton label='Back to Commissions' className='bg-card'/>
      <PageHeader title='My Commission Withdrawals'/>

      <Grid className='grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {withdrawals.map((w) => (
          <WithdrawalCard
            key={w._id}
            withdrawal={w}
          />
        ))}
      </Grid>
    </FlexCol>
  )
}

export default AgentCommissonWithdrawl
