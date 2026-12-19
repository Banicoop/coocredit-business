import React from 'react'
import { Grid } from '../ui/ui-layout'


const Skeleton = () => {
  return (
    <Grid className='grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
        {Array.from({ length: 6 }).map((_, i) => (
          <div className='h-56 animate-pulse rounded-xl border bg-white' key={i}/>
        ))}
    </Grid>
  )
}

export default Skeleton
