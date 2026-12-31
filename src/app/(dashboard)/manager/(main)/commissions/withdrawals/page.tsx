'use client';

import { useState } from 'react';
import { BackButton } from '@/components/primitives/buttons/BackButton';
import Button from '@/components/primitives/buttons/Button';
import { Modal } from '@/components/primitives/modals/Modal';
import { FlexCol, Grid } from '@/components/ui/ui-layout';
import { useCommissionWithdrawal, useReviewWithdrawal } from '@/lib/hooks/commisions';
import { Review, Withdrawal } from '@/types/domains/commission.type';
import { CommissionSkeleton, fullName, WithdrawalCard } from '@/components/ui/xommissions/WithdrawalCards';


const CommissionWithdrawal = () => {
  const { data, isLoading, isError, refetch } = useCommissionWithdrawal() as any;
  const { mutate, isPending } = useReviewWithdrawal();
  const [review, setReview] = useState<Review | null>(null);

  // Finds the array in the response. Replace with the exact path once confirmed.
  const withdrawals: Withdrawal[] = [data?.data?.payload, data?.data?.data].find(Array.isArray) ?? [];

  const close = () => {
    if (!isPending) setReview(null);
  };

  const confirm = () => {
    if (!review) return;
    mutate(
      { requestId: review.withdrawal.requestId, decision: 'approve' },
      { onSuccess: () => setReview(null) },
    );
  };


  const renderContent = () => {
    if (isLoading) {
      return(
          <Grid className='grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
            {Array.from({ length: 6 }).map((_, i) => (
              <CommissionSkeleton key={i} />
            ))}
          </Grid>
      )
    }

    if (isError) {
      return (
        <div className='flex flex-col items-center gap-3'>
          <p>Could not load withdrawal requests.</p>
          <Button onClick={() => refetch()}>Retry</Button>
        </div>
      );
    }

    if (!withdrawals.length) {
      return <p className='text-sm text-gray-500'>No withdrawal requests.</p>;
    }

    return (
      <Grid className='grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3'>
         {withdrawals.map((w) => (
            <WithdrawalCard
              key={w._id}
              withdrawal={w}
              onApprove={(withdrawal) =>
                setReview({
                  withdrawal,
                  decision: "approve",
                })
              }
            />
          ))}
      </Grid>
    );
  };

  const action = review?.decision === 'approve' ? 'Approve' : 'Decline';

  return (
    <FlexCol className='flex flex-col gap-6'>
      <BackButton label='Back to Commissions' className='bg-card'/>

      {renderContent()}

      <Modal open={review !== null} onOpenChange={(open: boolean) => !open && close()}>
        <Modal.Header title={`${action} withdrawal`} description='' />

        <Modal.Body>
          {review && (
            <p className='text-sm text-gray-500'>
              {action} the withdrawal request from{' '}
              {fullName(review.withdrawal)} ({review.withdrawal.requestId})?
            </p>
          )}
        </Modal.Body>

        <Modal.Footer>
          <Button variant='ghost' disabled={isPending} onClick={close}>
            Cancel
          </Button>
          <Button variant='primary' disabled={isPending} onClick={confirm}>
            {isPending ? 'Submitting...' : `Yes, ${action}`}
          </Button>
        </Modal.Footer>
      </Modal>
    </FlexCol>
  );
};

export default CommissionWithdrawal;
