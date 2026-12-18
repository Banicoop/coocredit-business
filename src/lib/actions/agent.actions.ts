'use server';

import { SERVER } from "@/utils/fetchUtil";
import { getAccessToken } from "./auth.actions";
import { LoanApplicationPayload } from "@/schema/loan.schema";


export type VerifyLoanPinPayload =
  | {
      type: "AGENT";
      pin: string;
    }
  | {
      type: "CUSTOMER";
      pin: string;
      userId: string;
    };


export const verifyLoanPin = async (
  payload: VerifyLoanPinPayload
) => {
  const token = await getAccessToken();

  try {
    const endpoint =
      payload.type === "AGENT"
        ? "agents/auth/verify-pin"
        : "business-users/auth/verify-pin";

    const body =
      payload.type === "AGENT"
        ? { pin: payload.pin }
        : {
            pin: payload.pin,
            userId: payload.userId,
          };

    const response = await SERVER.post(
      endpoint,
      body,
      { token }
    ) as any;

    if (response.error || !response.data) {
      return {
        success: false as const,
        error: response.error || "PIN verification failed.",
      };
    }

    return {
      success: true as const,
      message: `${payload.type === "AGENT" ? "Agent" : "Customer"} PIN verified successfully.`,
      data: response.data,
    };
  } catch (error: unknown) {
    console.error("LOAN PIN VERIFICATION ERROR:", error);

    return {
      success: false as const,
      error:
        error instanceof Error
          ? error.message
          : "Unable to verify PIN. Please try again.",
    };
  }
};


export type NewLoanResponse =
  | {
      success: true;
      message: string;
      data: any;
    }
  | {
      success: false;
      error: string;
    };

export const newLoanAction = async (
  payload: LoanApplicationPayload
): Promise<NewLoanResponse> => {
  try {
    const token = await getAccessToken();

    const res = await SERVER.post(
      "business-users/loans/apply?platform=web",
      payload,
      { token }
    );

    // console.log("NEW LOAN RESPONSE:", res);

    if (res.error || !res.data) {
      return {
        success: false,
        error: res.error || "Unable to process loan application.",
      };
    }

    return {
      success: true,
      message: res.message || "Loan application successful!",
      data: res.data,
    };
  } catch (error) {
    return {
      success: false,
      error:
        error instanceof Error
          ? error.message
          : "Unable to submit loan application. Please try again.",
    };
  }
};


export type CommissionParams = {
  page?: number;
  search?: string;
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