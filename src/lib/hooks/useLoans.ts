'use client';

import { toast } from "sonner";
import { keepPreviousData, useQuery, useMutation, useQueryClient  } from '@tanstack/react-query';
import { getAllLoans, getDailyRepayments } from '../fetchUtil/loans';
import { loanQueryKeys } from './queries/keys';
import { GetLoansParams, RepaymentQuery } from '@/types/domains/loan.types';
import { approveBusinessLoans, rejectBusinessLoans } from '../actions/manager.actions';
import { unwrap } from '../api';
import { newLoanAction, verifyLoanPin, VerifyLoanPinPayload } from "../actions/agent.actions";
import { LoanApplicationPayload } from "@/schema/loan.schema";
import { downloadLoanReport, LoanReportFormat } from "../actions/loan.actions";



type LoanActionInput = {
  loanId: string;
};

type RejectLoanInput = LoanActionInput & {
  reason?: string;
};



export const useGetAllLoans = (
  params: GetLoansParams = {},
) => {
  const duration= params.duration ?? 'all';
  const page = params.page
  const isCustom = duration === 'custom';

  const canFetch =
    !isCustom ||
    (!!params.startDate &&
      !!params.endDate &&
      params.startDate <= params.endDate);

  const queryParams: GetLoansParams = {
    ...params,
    duration,
    page,
    ...(isCustom
      ? {}
      : {
          startDate: undefined,
          endDate: undefined,
        }),
  };

  return useQuery({
    queryKey: loanQueryKeys.list(queryParams),

    queryFn: async () => {
      const response = await getAllLoans(queryParams) as any;

      if (!response || response.error) {
        throw new Error(
          response?.error || 'Failed to fetch loans',
        );
      }

      return response;
    },

    placeholderData: keepPreviousData,
    enabled: canFetch,
    staleTime: 30_000,
    refetchOnWindowFocus: false,
    retry: 1,
  });
};


export const useGetDailyRepayment = (
  query: RepaymentQuery = {}
) => {
  const isCustom = query.timeframe === 'custom';

  const canFetch =
    !isCustom ||
    (
      Boolean(query.startDate) &&
      Boolean(query.endDate) &&
      query.startDate! <= query.endDate!
    );

  return useQuery({
    queryKey: ['repayments', query],

    queryFn: async () => {
      const res = await getDailyRepayments(query) as any;

      if (!res || res.error || res.success === false) {
        throw new Error(
          res?.error ||
          res?.message ||
          'Failed to fetch repayments'
        );
      }

      return res;
    },
    enabled: canFetch,
    placeholderData: keepPreviousData,
    staleTime: 30_000,
    refetchOnWindowFocus: false,
    retry: 1,
  });
};




const invalidateLoanQueries = async (
  queryClient: ReturnType<typeof useQueryClient>,
  loanId: string,
) => {
  await Promise.all([
    queryClient.invalidateQueries({
      queryKey: ['loans'],
    }),
    queryClient.invalidateQueries({
      queryKey: ['loan', loanId],
    }),
  ]);
};

export const useApproveBusinessLoan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ loanId }: LoanActionInput) =>
      unwrap(approveBusinessLoans({ loanId })),

    onSuccess: async (_data, { loanId }) => {
      await invalidateLoanQueries(queryClient, loanId);
    },
  });
};

export const useRejectBusinessLoan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ loanId, reason }: RejectLoanInput) =>
      unwrap(rejectBusinessLoans({ loanId, reason })),

    onSuccess: async (_data, { loanId }) => {
      await invalidateLoanQueries(queryClient, loanId);
    },
  });
};


export function useVerifyLoanPin() {
  return useMutation({
    mutationKey: ["loans", "verify-pin"],

    mutationFn: async (payload: VerifyLoanPinPayload) => {
      const res = await verifyLoanPin(payload);

      if (!res.success) {
        throw new Error(res.error);
      }

      return res;
    },

    onError: (error) => {
      toast.error(error.message || "PIN verification failed.");
    },
  });
}


export const useNewLoan = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: LoanApplicationPayload) => {
      const response = await newLoanAction(payload);

      if (!response.success) {
        throw new Error(response.error);
      }

      return response;
    },

    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({
          queryKey: ["loans"],
        }),
        queryClient.invalidateQueries({
          queryKey: ["business-loans"],
        }),
      ]);
    },
  });
};


export const useDownloadLoanReport = () => {
  return useMutation({
    mutationKey: ['loans', 'download-report'],

    mutationFn: async (format: LoanReportFormat) => {
      const res = await downloadLoanReport(format);

      if (!res.success) {
        throw new Error(res.error);
      }

      return res.data;
    },

    onSuccess: (blob, format) => {
      // @ts-ignore
      const file = new Blob([blob], {
        type:
          format === 'pdf'
            ? 'application/pdf'
            : 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      });

      const url = window.URL.createObjectURL(file);

      const link = document.createElement('a');
      link.href = url;
      link.download = `loan-report.${format}`;

      document.body.appendChild(link);
      link.click();
      link.remove();

      window.URL.revokeObjectURL(url);

      toast.success('Loan report downloaded successfully');
    },

    onError: (error) => {
      toast.error(error.message || 'Unable to download loan report');
    },
  });
};