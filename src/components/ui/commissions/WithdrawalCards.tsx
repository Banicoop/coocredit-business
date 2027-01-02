import Button from "@/components/primitives/buttons/Button";
import Typography from "@/components/primitives/Typography";
import { formatDate } from "@/helpers/funcs";
import { cn } from "@/lib/utils";
import { Withdrawal } from "@/types/domains/commission.type";

interface WithdrawalCardProps {
  withdrawal: Withdrawal;
  onApprove?: (withdrawal: Withdrawal) => void;
  onReject?: (withdrawal: Withdrawal) => void;
}

export const commissionStatusStyles: Record<string, string> = {
  pending: "bg-amber-100 text-amber-700",
  approved: "bg-emerald-100 text-emerald-700",
  rejected: "bg-red-100 text-red-700",
  completed: "bg-blue-100 text-blue-700",
};

export const fullName = (w: Withdrawal) =>
  [w.userDetails?.firstName, w.userDetails?.lastName]
    .filter(Boolean)
    .join(' ') || w.userId;

export const WithdrawalCard = ({ withdrawal: w, onApprove, onReject }: WithdrawalCardProps) => {

  return (
    <div className="flex flex-col gap-3 rounded-lg border bg-card p-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-2">
        <p className="font-semibold">{fullName(w)}</p>

        <span
          className={cn(
            "rounded-full px-2 py-1 text-xs capitalize",
            commissionStatusStyles[w.status] ?? "bg-gray-100 text-gray-700"
          )}
        >
          {w.status}
        </span>
      </div>

      {/* Withdrawal Details */}
      <div className="text-sm text-gray-500">
        <p>{w.requestId}</p>

        <p className="capitalize">
          {w.commissions.length}{" "}
          {w.commissions.length === 1
            ? "commission"
            : "commissions"}
        </p>

        <p>Requested {formatDate(w.requestedAt)}</p>
        {w.rejectionReason && (
          <Typography variant="small" color="destructive" className="mt-2">
            Reason: {w.rejectionReason}
          </Typography>
        )}
      </div>

      {/* Actions */}
      {w.status === "pending" &&  onApprove && onReject && (
        <div className="flex justify-end gap-2">
            <Button
                variant='ghost'
                onClick={() => onReject(w)}
                >
                  Decline
            </Button>
          <Button
            variant="primary"
            onClick={() => onApprove(w)}
          >
            Approve
          </Button>
        </div>
      )}
    </div>
  );
};

export const CommissionSkeleton = () => (
  <div className='h-56 animate-pulse rounded-xl border bg-white' />
);
