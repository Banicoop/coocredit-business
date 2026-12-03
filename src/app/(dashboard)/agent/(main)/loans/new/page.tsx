
'use client';

import { Suspense, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';

import { BackButton } from '@/components/primitives/buttons/BackButton';
import { FlexCol } from '@/components/ui/ui-layout';
import { LoanApplicationPayload } from '@/schema/loan.schema';

import NewLoanApplication from '../_sections/NewLoanApplication';
import { CardSkeleton } from '@/helpers/skeleton';
import { useNewLoan } from '@/lib/hooks/useLoans';
import LoanSuccessModal from '../@modals/LoanSuccessModal';

const LoanApplicationContent = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const customerId = searchParams.get('customerId');
  const businessId = searchParams.get('businessId');

  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const { mutateAsync, isPending } = useNewLoan();

  const handleSubmit = async (payload: LoanApplicationPayload) => {
    try {
      const response = await mutateAsync(payload);

      toast.success(response.message);
      setShowSuccessModal(true);
    } catch (error) {
      toast.error(
        error instanceof Error
          ? error.message
          : 'Loan application failed.'
      );
    }
  };

  if (!customerId || !businessId) return null;

  return (
    <>
      <FlexCol className="gap-6">
        <BackButton label="Back" />

        <NewLoanApplication
          isPending={isPending}
          userId={customerId}
          businessId={businessId}
          onSubmit={handleSubmit}
        />
      </FlexCol>

      <LoanSuccessModal
        open={showSuccessModal}
        setOpen={setShowSuccessModal}
        onBack={() => router.push('/loans')}
      />
    </>
  );
};

const LoanApplicationPage = () => (
  <Suspense fallback={<CardSkeleton />}>
    <LoanApplicationContent />
  </Suspense>
);

export default LoanApplicationPage;
