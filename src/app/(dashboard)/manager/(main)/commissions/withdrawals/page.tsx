'use client';

import { BackButton } from '@/components/primitives/buttons/BackButton';
import { Grid } from '@/components/ui/ui-layout';
import { useCommissionWithdrawal } from '@/lib/hooks/commisions';
import React from 'react'


const CommissionWithdrawal = () => {

  const { data } = useCommissionWithdrawal();

  console.log('data:', data);

  return (
    <Grid className='gap-6'>
      <BackButton/>
    </Grid>
  )
}

export default CommissionWithdrawal;
