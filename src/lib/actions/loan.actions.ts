'use server';

import { SERVER } from '@/utils/fetchUtil';
import { getAccessToken } from './auth.actions';

export type LoanReportFormat = 'pdf' | 'xlsx';

export const downloadLoanReport = async (format: LoanReportFormat) => {
  try {
    const token = await getAccessToken();

    const result = await SERVER.get<Blob>('admin/loans/download', {
      token,
      query: { format },
      responseType: 'blob',
    });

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
          : 'Unable to download report. Please try again later.',
    };
  }
};

