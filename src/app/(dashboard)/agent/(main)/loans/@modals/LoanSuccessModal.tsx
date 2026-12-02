import Button from '@/components/primitives/buttons/Button';
import { Modal } from '@/components/primitives/modals/Modal';
import { CheckCircle2 } from 'lucide-react';
import React from 'react';

type LoanSuccessModalProps = {
  open: boolean;
  setOpen: (open: boolean) => void;
  onBack?: () => void;
};

const LoanSuccessModal = ({
  open,
  setOpen,
  onBack,
}: LoanSuccessModalProps) => {
  const handleBack = () => {
    setOpen(false);
    onBack?.();
  };

  return (
    <Modal onOpenChange={setOpen} open={open}>
      <Modal.Header
        title="Loan Application Successful"
        description="Your loan application has been submitted successfully."
      />

      <Modal.Body>
        <div className="flex flex-col items-center justify-center py-6 text-center">
          <div className="mb-5 flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
            <CheckCircle2
              size={44}
              className="text-green-600"
              strokeWidth={1.8}
            />
          </div>

          <h3 className="text-lg font-semibold text-gray-900">
            Application Submitted!
          </h3>

          <p className="mt-2 max-w-sm text-sm leading-6 text-gray-500">
            Your loan application is now being reviewed. You will be notified
            once there is an update on your application.
          </p>
        </div>
      </Modal.Body>

      <Modal.Footer>
        <Button onClick={handleBack} className="w-full">
          Back to Loans
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default LoanSuccessModal;
