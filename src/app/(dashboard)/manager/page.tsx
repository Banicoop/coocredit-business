import { Grid } from '@/components/ui/ui-layout';
import CardsAndInsight, { Quality } from './(main)/_section/CardsAndInsight';
import DisbursementCollectionChart from './(main)/_section/DSChart';
import BranchCharts from './(main)/_section/BranchCharts';
import { getManagerDashboardStats } from '@/lib/api';
import ErrorPage from '@/components/ui/ErrorPage';
import { Suspense } from 'react';
import Skeleton from '@/components/primitive-ui/skeleton';


const ManagerDashboard = async () => {

  const data = await getManagerDashboardStats({startDate: '', endDate: ''}) as any;

  if(!data?.data) return(
    <Grid className='p-4'>
      <ErrorPage label="Couldn't load dashboard stats"/>
    </Grid>
  )

  return (
    <Suspense fallback={<Skeleton/>}>
      <Grid className='gap-6'>

        <CardsAndInsight stats={data.data}/>

        <Grid className='md:grid-cols-2 lg:grid-cols-4 gap-6'>
          <DisbursementCollectionChart className='lg:col-span-3'/>
          <Quality/>
        </Grid>

        <BranchCharts />
      </Grid>
    </Suspense>
  )
}

export default ManagerDashboard;
