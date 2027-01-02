export type Commission = {
  _id: string;
  taskType: string;
  amount: number;
  rewardPoints: number;
  loanId?: string;
  repaymentId?: string;
  status: string;
  calculatedAt: string | Date;
  commissionId: string;
  userId: string;
  agentId: string;
  createdAt: string | Date;
  payableAt?: string | Date;
  profile?: {
    firstName?: string;
    lastName?: string;
    LastName?: string;
    product?: string;
    userId?: string;
  };
  user?: {
    firstName?: string;
    lastName?: string;
    profileImage?: string;
  };
};

export type CommissionParams = {
  page?: number;
  size?: number;
  search?: string;
};

export type CommssionWithdrawalPayload = {
  commissionIds: string[];
};

export type ReviewWithdrawalPayload = {
  decision: 'approve' | 'reject';
  requestId: string;
  rejectionReason?: string;
};

export type Withdrawal = {
  _id: string;
  requestId: string;
  userId: string;
  userDetails?: { firstName?: string; lastName?: string };
  commissions: string[];
  status: string;
  rejectionReason?: string;
  requestedAt: string;
};

export type Review = { withdrawal: Withdrawal; decision: 'approve' | 'reject' };

