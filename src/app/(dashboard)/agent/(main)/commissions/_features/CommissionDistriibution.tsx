type CommissionItem = {
  product: string;
  count: number;
  percentage: number;
};

const COLORS = [
  '#6366f1', // indigo
  '#10b981', // emerald
  '#f59e0b', // amber
  '#ec4899', // pink
  '#06b6d4', // cyan
  '#8b5cf6', // violet
  '#ef4444', // red
];

const RADIUS = 40;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

const titleCase = (s: string) =>
  s.replace(/[_-]/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());

const CommissionDistribution =  ({ items }: { items: CommissionItem[] }) => {

//   let items: CommissionItem[] = [];

//   try {
//     const res = await getCommissionDist() as any;
//     items = res?.data ?? res?.payload ?? [];
//   } catch (err) {
//     console.error('Failed to load commission distribution:', err);
//   }

  const total = items.reduce((sum, i) => sum + i.count, 0);

  // Precompute donut segments (length + offset along the circle)
  let offset = 0;
  const segments = items.map((item, idx) => {
    const fraction = total > 0 ? item.count / total : 0;
    const length = fraction * CIRCUMFERENCE;
    const seg = {
      ...item,
      color: COLORS[idx % COLORS.length],
      length,
      offset,
    };
    offset += length;
    return seg;
  });

  // Small visual gap between slices (not needed for a single slice)
  const gap = segments.length > 1 ? 2 : 0;

  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
      <div className="mb-6">
        <h2 className="text-lg font-semibold text-gray-900">
          Commission Distribution
        </h2>
        <p className="text-sm text-gray-500">
          Breakdown of commissions by product
        </p>
      </div>

      {items.length === 0 ? (
        <div className="flex h-48 items-center justify-center rounded-xl border border-dashed border-gray-200 text-sm text-gray-400">
          No commission data available yet
        </div>
      ) : (
        <div className="flex flex-col items-center gap-8 sm:flex-row">
          {/* Donut chart */}
          <div className="relative h-52 w-52 shrink-0">
            <svg viewBox="0 0 100 100" className="h-full w-full -rotate-90">
              {/* track */}
              <circle
                cx="50"
                cy="50"
                r={RADIUS}
                fill="none"
                stroke="#f3f4f6"
                strokeWidth="12"
              />
              {segments.map((seg) => (
                <circle
                  key={seg.product}
                  cx="50"
                  cy="50"
                  r={RADIUS}
                  fill="none"
                  stroke={seg.color}
                  strokeWidth="12"
                  strokeDasharray={`${Math.max(seg.length - gap, 0)} ${
                    CIRCUMFERENCE - Math.max(seg.length - gap, 0)
                  }`}
                  strokeDashoffset={-seg.offset}
                  strokeLinecap="butt"
                >
                  <title>{`${titleCase(seg.product)}: ${seg.count} (${seg.percentage}%)`}</title>
                </circle>
              ))}
            </svg>

            {/* Center label */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-gray-900">
                {total.toLocaleString()}
              </span>
              <span className="text-xs uppercase tracking-wide text-gray-500">
                Total
              </span>
            </div>
          </div>

          {/* Legend with progress bars */}
          <ul className="w-full flex-1 space-y-4">
            {segments.map((seg) => (
              <li key={seg.product}>
                <div className="mb-1 flex items-center justify-between text-sm">
                  <span className="flex items-center gap-2 font-medium text-gray-800">
                    <span
                      className="inline-block h-3 w-3 rounded-full"
                      style={{ backgroundColor: seg.color }}
                    />
                    {titleCase(seg.product)}
                  </span>
                  <span className="text-gray-500">
                    {seg.count.toLocaleString()}{' '}
                    <span className="font-semibold text-gray-900">
                      ({seg.percentage}%)
                    </span>
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-gray-100">
                  <div
                    className="h-full rounded-full"
                    style={{
                      width: `${seg.percentage}%`,
                      backgroundColor: seg.color,
                    }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default CommissionDistribution;
