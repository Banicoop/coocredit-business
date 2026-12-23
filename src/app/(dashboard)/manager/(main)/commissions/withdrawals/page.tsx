'use client';

import { useState } from 'react';
import { BackButton } from '@/components/primitives/buttons/BackButton';
import Button from '@/components/primitives/buttons/Button';
import { Modal } from '@/components/primitives/modals/Modal';
import { FlexCol, Grid } from '@/components/ui/ui-layout';
import { useCommissionWithdrawal, useReviewWithdrawal } from '@/lib/hooks/commisions';


type Withdrawal = {
  _id: string;
  requestId: string;
  userId: string;
  userDetails?: { firstName?: string; lastName?: string };
  commissions: string[];
  status: string;
  requestedAt: string;
};

type Review = { withdrawal: Withdrawal; decision: 'approve' | 'reject' };

const fullName = (w: Withdrawal) =>
  [w.userDetails?.firstName, w.userDetails?.lastName]
    .filter(Boolean)
    .join(' ') || w.userId;

const formatDate = (date: string) =>
  new Intl.DateTimeFormat('en-NG', {
    dateStyle: 'medium',
    timeStyle: 'short',
    timeZone: 'Africa/Lagos',
  }).format(new Date(date));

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
      return <p className='text-sm text-gray-500'>Loading requests...</p>;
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
          <div key={w._id} className='flex flex-col gap-3 rounded-lg border p-4 bg-card'>
            <div className='flex items-start justify-between gap-2'>
              <p className='font-semibold'>{fullName(w)}</p>
              <span className='rounded-full bg-gray-100 px-2 py-1 text-xs capitalize text-gray-700'>
                {w.status}
              </span>
            </div>

            <div className='text-sm text-gray-500'>
              <p>{w.requestId}</p>
              <p className='capitalize'>
                {w.commissions.length}{' '}
                {w.commissions.length === 1 ? 'commission' : 'commissions'}
              </p>
              <p>Requested {formatDate(w.requestedAt)}</p>
            </div>

            {w.status === 'pending' && (
              <div className='flex justify-end gap-2'>
                {/* <Button
                  variant='ghost'
                  onClick={() => setReview({ withdrawal: w, decision: 'reject' })}
                >
                  Decline
                </Button> */}
                <Button
                  variant='primary'
                  onClick={() => setReview({ withdrawal: w, decision: 'approve' })}
                >
                  Approve
                </Button>
              </div>
            )}
          </div>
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
