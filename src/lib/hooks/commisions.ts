import { queryOptions, useQuery } from "@tanstack/react-query";
import { getAllCommissions } from "../actions/manager.actions";



export const commissionKeys = {
  all: ["commissions"] as const,
  list: () => [...commissionKeys.all, "list"] as const,
};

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
