import { MIKAN_OUTLINE, MIKAN_VIEWBOX } from "@/constants/mikanOutline";
import { cn } from "@/lib/utils";

export function Spinner({ className }: { className?: string }) {
  return (
    <svg
      role="status"
      aria-label="Loading"
      viewBox={MIKAN_VIEWBOX}
      fill="none"
      stroke="currentColor"
      strokeWidth={18}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={cn("mx-auto my-6 block size-12 text-primary", className)}
    >
      <path d={MIKAN_OUTLINE} className="opacity-20" />
      <path
        d={MIKAN_OUTLINE}
        pathLength={1}
        strokeDasharray="1 2"
        className="animate-trace motion-reduce:animate-none"
      />
    </svg>
  );
}
