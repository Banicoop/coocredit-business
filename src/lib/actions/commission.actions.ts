'use server';

import { SERVER } from "@/utils/fetchUtil";
import { getAccessToken } from "./auth.actions";
import { CommissionParams } from "@/types/domains/commission.type";

export const getAllCommissions = async ({
  page = 1,
  size = 50,
  search = '',
}: CommissionParams = {}) => {
  try {
    const token = await getAccessToken();

    // URLSearchParams takes care of encoding spaces, &, # and so on
    const query = new URLSearchParams({
      page: String(page),
      size: String(size),
    });
    if (search) query.set('search', search);

    const result = await SERVER.get(`commission?${query}`, { token });

    return {
      success: true as const,
      data: result,
    };
  } catch (error: unknown) {
    return {
      success: false as const,
      error:
        error instanceof Error
          ? error.message
          : 'Something went wrong. Please try again later',
    };
  }
};


export const getAgentCommissionAction = async ({
  page = 1,
  search = '',
}: CommissionParams = {}) => {
  const token = await getAccessToken();

  try {
    const query = new URLSearchParams({ page: String(page) });
    if (search.trim()) query.set('search', search.trim());

    const result = await SERVER.get(`commission/users?${query.toString()}`, {
      token,
    });

    if (result.error || !result.data) {
      return {
        success: false,
        error: result.error || 'Unable to fetch commissions.',
      };
    }

    return {
      success: true,
      message: result.message || 'Commissions fetched successfully.',
      data: result.data,
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : 'Unable to fetch commissions. Please try again.',
    };
  }
};
