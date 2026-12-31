import { PageHeader } from '@/components/ui/PageHeader';
import { Grid } from '@/components/ui/ui-layout';
import { getCommissionDist } from '@/lib/api.agent';
import CommissionDistribution from './_features/CommissionDistriibution';
import AgentCommissionTracker from './_features/AgentCommissionTracker';
import { CreditCardIcon } from 'lucide-react';


const AgentCommissionTrackerPage = async () => {

  const res = await getCommissionDist() as any;

  return (
    <Grid className="gap-6">
      <PageHeader 
        title="Commission Tracker" 
        actions={[
          {
            label: 'My Withdrawals',
            icon: <CreditCardIcon size={17}/>,
            // variant: 'primary',
            href: '/agent/commissions/withdrawals'
          }
        ]}/>

      <CommissionDistribution items={res?.data ?? res?.payload ?? []}/>

      <AgentCommissionTracker/>
     
    </Grid>
  );
};

export default AgentCommissionTrackerPage;
