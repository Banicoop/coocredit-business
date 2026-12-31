import { CommissionParams, CommssionWithdrawalPayload, ReviewWithdrawalPayload } from "@/types/domains/commission.type";
import { keepPreviousData, queryOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { getCommissionsWithdrawals } from "../actions/manager.actions";
import { agentCommissionKeys, commissionKeys } from "./queries/keys";
import { getAgentCommissionAction, getAllCommissions, getUserCommissionWithdrawal, requestWithdrawal, reviewWithdrawal } from "../actions/commission.actions";
import { toast } from "sonner";


export const commissionsQueryOptions = ({
  page = 1,
  size = 50,
  search = '',
}: CommissionParams = {}) =>
  queryOptions({
    // Defaults are applied first, so () and ({ page: 1 }) share one cache entry
    queryKey: commissionKeys.list({ page, size, search }),
    queryFn: async () => {
      const res = await getAllCommissions({ page, size, search });

      // Convert the { success: false } result into a real error
      if (!res.success) throw new Error(res.error);

      return res.data;
    },
    staleTime: 60 * 1000, // treat data as fresh for 1 minute
    placeholderData: keepPreviousData, // keep old results while the next load
  });

export const useGetAllCommissions = (params?: CommissionParams) => useQuery(commissionsQueryOptions(params));



export const useAgentCommission = ({
  page = 1,
  search = '',
}: CommissionParams = {}) => {
  return useQuery({
    queryKey: agentCommissionKeys.list({ page, search }),
    queryFn: async () => {
      const res = await getAgentCommissionAction({ page, search });

      if (!res.success) {
        throw new Error(res.error || 'Failed to fetch commissions');
      }

      return res.data;
    },
    placeholderData: keepPreviousData, // no flicker when changing page or search
    staleTime: 60 * 1000,
  });
};

export const useCommissionWithdrawal = ({
  page = 1,
  search = '',
}: CommissionParams = {}) => {
  return useQuery({
    queryKey: commissionKeys.list({ page, search }),
    queryFn: async () => {
      const res = await getCommissionsWithdrawals({ page, search });

      if (!res.success) {
        throw new Error(res.error || 'Failed to fetch commissions');
      }

      return res.data;
    },
    placeholderData: keepPreviousData, // no flicker when changing page or search
    staleTime: 60 * 1000,
  });
};


export const useUserCommissionWithdrawal = ({
  page = 1,
  search = '',
}: CommissionParams = {}) => {
  return useQuery({
    queryKey: commissionKeys.list({ page, search }),
    queryFn: async () => {
      const res = await getUserCommissionWithdrawal({ page, search });

      if (!res.success) {
        throw new Error(res.error || 'Failed to fetch commissions');
      }

      return res.data;
    },
    placeholderData: keepPreviousData, // no flicker when changing page or search
    staleTime: 60 * 1000,
  });
};

export const useRequestWithdrawal = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: CommssionWithdrawalPayload) => {
      const res = await requestWithdrawal(payload);

      // Turn { success: false } into an error so onError runs
      if (!res.success) throw new Error(res.error);

      return res;
    },
    onSuccess: (res) => toast.success(res.message),
    onError: (error) => toast.error(error.message),
    // Refresh even after an error: a timed-out request may still have gone through
    onSettled: () =>
      queryClient.invalidateQueries({ queryKey: commissionKeys.all }),
  });
};


export const useReviewWithdrawal = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (payload: ReviewWithdrawalPayload) => {
      const res = await reviewWithdrawal(payload);
      if (!res.success) throw new Error(res.error);
      return res;
    },
    onSuccess: async (res) => {
      toast.success(res.message);
      // Refresh all commission withdrawal lists
      await queryClient.invalidateQueries({
        queryKey: commissionKeys.lists(),
      });
    },
    onError: (error) => toast.error(error.message),
    // Returning the promise keeps isPending true until the list has refreshed
  })
};
