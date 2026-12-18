import { PageHeader } from '@/components/ui/PageHeader';
import { Grid } from '@/components/ui/ui-layout';
import { getCommissionDist } from '@/lib/api.agent';
import CommissionDistribution from './_features/CommissionDistriibution';
import AgentCommissionTracker from './_features/AgentCommissionTracker';


const AgentCommissionTrackerPage = async () => {

  const res = await getCommissionDist() as any;

  return (
    <Grid className="gap-6 p-4 md:p-6">
      <PageHeader title="Commission Tracker" />

      <CommissionDistribution items={res?.data ?? res?.payload ?? []}/>

      <AgentCommissionTracker/>
     
    </Grid>
  );
};

export default AgentCommissionTrackerPage;
