'use client';

import Button from '@/components/primitives/buttons/Button';
import { Modal } from '@/components/primitives/modals/Modal';
import { useRequestWithdrawal } from '@/lib/hooks/commisions';
import { Commission } from '@/types/domains/commission.type';
import { Dispatch, SetStateAction } from 'react';

interface Props {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  commission: Commission;
}

const formatNaira = (amount: number) =>
  new Intl.NumberFormat('en-NG', {
    style: 'currency',
    currency: 'NGN',
  }).format(amount);

const CommissionWithdrawalModal = ({ open, setOpen, commission }: Props) => {
  const { mutate, isPending } = useRequestWithdrawal();

  const customerName = [
    commission.profile?.firstName,
    commission.profile?.lastName,
  ]
    .filter(Boolean)
    .join(' ');

  // Don't let the modal close while the request is in flight
  const handleOpenChange = (next: boolean) => {
    if (!isPending) setOpen(next);
  };

  const handleProceed = () => {
    mutate(
      { commissionIds: [commission.commissionId] },
      { onSuccess: () => setOpen(false) }, // stays open on error, so they can retry
    );
  };

  return (
    <Modal open={open} onOpenChange={handleOpenChange}>
      <Modal.Header title='Request commission withdrawal' description='' />

      <Modal.Body>
        <p className='text-sm text-gray-500'>
          Do you want to request withdrawal of{' '}
          <span className='font-semibold text-gray-900'>
            {formatNaira(commission.amount)}
          </span>
          {customerName && ` earned from ${customerName}`}?
        </p>
      </Modal.Body>

      <Modal.Footer>
        <Button
          variant='ghost'
          disabled={isPending}
          onClick={() => setOpen(false)}
        >
          Cancel
        </Button>
        <Button variant='primary' disabled={isPending} onClick={handleProceed}>
          {isPending ? 'Submitting...' : 'Yes, Proceed'}
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default CommissionWithdrawalModal;
