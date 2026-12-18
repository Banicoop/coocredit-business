import { keepPreviousData, queryOptions, useQuery } from "@tanstack/react-query";
import { getAllCommissions } from "../actions/manager.actions";
import { agentCommissionKeys, commissionKeys } from "./queries/keys";
import { CommissionParams, getAgentCommissionAction } from "../actions/agent.actions";



export const commissionsQueryOptions = () =>
  queryOptions({
    queryKey: commissionKeys.list(),
    queryFn: async () => {
      const res = await getAllCommissions();

      // Convert the { success: false } result into a real error
      if (!res.success) throw new Error(res.error);

      return res.data;
    },
    staleTime: 60 * 1000, // treat data as fresh for 1 minute
  });

export const useGetAllCommissions = () => useQuery(commissionsQueryOptions());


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
