import { AlertTriangle, CheckCircle, Bell } from "lucide-react";

type StatusLevel = "critical" | "warning" | "safe";

interface StatusBannerProps {
  level: StatusLevel;
  message: string;
}

const statusConfig = {
  critical: {
    icon: AlertTriangle,
    label: "EMERGENCY ACTIVE",
    className: "bg-alert-critical text-alert-critical-foreground glow-critical animate-alert-pulse",
  },
  warning: {
    icon: Bell,
    label: "WATCH ACTIVE",
    className: "bg-alert-warning text-alert-warning-foreground glow-warning",
  },
  safe: {
    icon: CheckCircle,
    label: "ALL CLEAR",
    className: "bg-alert-safe text-alert-safe-foreground glow-safe",
  },
};

export function StatusBanner({ level, message }: StatusBannerProps) {
  const config = statusConfig[level];
  const Icon = config.icon;

  return (
    <div className={`${config.className} px-4 py-3 rounded-xl flex items-center gap-3`}>
      <Icon className="w-5 h-5 flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className="text-xs font-bold tracking-wider opacity-80">{config.label}</p>
        <p className="text-sm font-semibold truncate">{message}</p>
      </div>
    </div>
  );
}