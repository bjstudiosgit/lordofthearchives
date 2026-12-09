import { Trophy } from "lucide-react";

export interface WinnerIndicatorProps {
  label?: string;
}

export function WinnerIndicator({ label = "Winner" }: WinnerIndicatorProps) {
  return (
    <Trophy
      size={15}
      className="h-[15px] w-[15px] shrink-0 text-brand"
      role="img"
      aria-label={label}
    />
  );
}
