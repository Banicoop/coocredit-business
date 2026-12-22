import { CommissionParams } from "@/types/domains/commission.type";
import { keepPreviousData, queryOptions, useQuery } from "@tanstack/react-query";
import { getCommissionsWithdrawals } from "../actions/manager.actions";
import { agentCommissionKeys, commissionKeys } from "./queries/keys";
import { getAgentCommissionAction, getAllCommissions } from "../actions/commission.actions";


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
    queryKey: agentCommissionKeys.list({ page, search }),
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

