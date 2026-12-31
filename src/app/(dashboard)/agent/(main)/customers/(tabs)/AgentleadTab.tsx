import Typography from '@/components/primitives/Typography';
import AgentCustomerTable from '@/components/tables/AgentCustomerTable';
import ErrorPage from '@/components/ui/ErrorPage';
import { Grid } from '@/components/ui/ui-layout';
import React from 'react'

const AgentleadTab = ({leads}: {leads: any}) => {

  if(!leads) return(
    <Grid className='p-4'>
      <ErrorPage label={leads?.error || 'Failed to load customer data'} href='/' />
    </Grid>
  )

  return (
    <Grid className='gap-5'>
      <Typography variant='h3'>Leads to Review</Typography>
      <AgentCustomerTable data={leads?.data ?? []} error={leads?.error} pagination={leads?.pagination}/>
    </Grid>
  )
}

export default AgentleadTab;
