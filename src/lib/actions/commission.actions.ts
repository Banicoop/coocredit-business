'use server';

import { SERVER } from "@/utils/fetchUtil";
import { getAccessToken } from "./auth.actions";
import { CommissionParams, CommssionWithdrawalPayload, ReviewWithdrawalPayload } from "@/types/domains/commission.type";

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



export const requestWithdrawal = async ({ commissionIds }: CommssionWithdrawalPayload) => {
  // Server actions can be called with any input, so check it here too
  if (
    !Array.isArray(commissionIds) ||
    commissionIds.length === 0 ||
    !commissionIds.every((id) => typeof id === 'string' && id.trim())
  ) {
    return {
      success: false as const,
      error: 'Select at least one commission.',
    };
  }

  try {
    const token = await getAccessToken();

    // Replace the path, and match the argument order of your SERVER.post
    const result = await SERVER.post(
      'commission/users/withdrawals',
      { commissionIds: [...new Set(commissionIds)] }, // no duplicate IDs
      { token },
    );

    // A successful POST may return no data, so only check for an error
    if (result.error) {
      return { success: false as const, error: String(result.error) };
    }

    return {
      success: true as const,
      message: result.message || 'Withdrawal request submitted.',
      data: result.data,
    };
  } catch (error: unknown) {
    return {
      success: false as const,
      error:
        error instanceof Error
          ? error.message
          : 'Unable to submit your withdrawal request.',
    };
  }
};


export const reviewWithdrawal = async ({
  requestId,
  decision, rejectionReason,
}: ReviewWithdrawalPayload) => {
  if (!requestId || !['approve', 'reject'].includes(decision)) {
    return { success: false as const, error: 'Invalid request.' };
  }

  const reason = rejectionReason?.trim();

  if (decision === 'reject' && !reason) {
    return { success: false as const, error: 'Please provide a reason for declining.' };
  }

  try {
    const token = await getAccessToken();

    // Replace the method, path and body with your real endpoint
    const result = await SERVER.post('commission/handle-withdrawal-request',
      { decision, requestId, ...(decision === 'reject' && { rejectionReason: reason }), },
      { token },
    );

    if (result.error) {
      return { success: false as const, error: String(result.error) };
    }

    return {
      success: true as const,
      message: result.message || `Withdrawal ${decision}.`,
    };
  } catch (error: unknown) {
    return {
      success: false as const,
      error:
        error instanceof Error
          ? error.message
          : 'Unable to update this request.',
    };
  }
};


export const getUserCommissionWithdrawal = async ({
  page = 1,
  search = '',
}: CommissionParams = {}) => {
  const token = await getAccessToken();

  try {
    const query = new URLSearchParams({ page: String(page) });
    if (search.trim()) query.set('search', search.trim());

    const result = await SERVER.get(`commission/users/withdrawals?${query.toString()}`, {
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
