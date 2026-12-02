'use client';

import { ProgressBar } from '../ui/ProgessBar'
import { Flex } from '../ui/ui-layout'
import Typography from '../primitives/Typography'
import { ActionDropdown } from '../ui/ActionDropDown'
import { Eye, Plus } from 'lucide-react'
import { BasicTable } from '../primitives/tables/BasicTable'
import { PaginationMeta } from '@/types/types';
import { useUrlPagination } from '@/hooks/useUrlPagination.';

const AgentCustomerTable = ({data, error, pagination}: {data: any[], error: string, pagination?: PaginationMeta}) => {

    const onPageChange = useUrlPagination();

    // console.info('data:', data);

    const columns = [
        {
          key: 'index',
          title: 'S/N',
          width: '45px',
          render: (_value: any, _row: any, index: number) => (
              <Typography variant='small' color="primary">
              {index + 1}
              </Typography>
          ),
        },
        { key: 'firstName', title: 'First Name' },
        { key: 'lastName', title: 'Last Name' },
        { key: 'phoneNumber', title: 'Phone Number' },
        { key: 'type', title: 'Type' },
        { key: 'creditScore',
            title: 'Credit Score',
            render: (val: number) => {
                const score = Math.round(val) || 0
                return(
                    <Flex className="flex items-center p-1 gap-1.5">
                        <ProgressBar value={score} className="bg-primary" />
                        <Typography color="active" weight="bold" variant="small">{score}%</Typography>
                    </Flex>
            )},
        },
        {
            key: '_id',
            title: 'Actions',
            render: (id: string, row: any) => (
            <ActionDropdown
                actions={[
                    { 
                        label: 'New Loan', 
                        href: `/agent/loans/new?customerId=${row.userId}&businessId=${row.businesses[0].businessId}`,
                        variant: 'primary', 
                        icon: Plus
                    },
                    { 
                        label: 'View Details', 
                        href: `/agent/customers/${id}`, 
                        variant: 'primary', icon: Eye 
                    },
                ]}
                
            />
            ),
        },
    ]
  return (
    <BasicTable
        columns={columns}
        error={error}
        data={data}
        onPageChange={onPageChange}
        pagination
        paginationMeta={pagination}
    />
  )
}

export default AgentCustomerTable;
