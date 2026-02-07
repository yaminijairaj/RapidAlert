import { AlertTriangle, Cloud, Flame, Waves, Wind, Clock } from "lucide-react";
import { cn } from "@/lib/utils";

export type AlertSeverity = "critical" | "warning" | "moderate" | "info";
export type AlertType = "earthquake" | "flood" | "fire" | "storm" | "general";

interface AlertCardProps {
  severity: AlertSeverity;
  type: AlertType;
  title: string;
  location: string;
  time: string;
  description: string;
  onClick?: () => void;
}

const severityConfig = {
  critical: {
    border: "border-alert-critical/50",
    badge: "bg-alert-critical text-alert-critical-foreground",
    glow: "glow-critical",
  },
  warning: {
    border: "border-alert-warning/50",
    badge: "bg-alert-warning text-alert-warning-foreground",
    glow: "glow-warning",
  },
  moderate: {
    border: "border-alert-moderate/50",
    badge: "bg-alert-moderate text-alert-moderate-foreground",
    glow: "",
  },
  info: {
    border: "border-alert-info/50",
    badge: "bg-alert-info text-alert-info-foreground",
    glow: "",
  },
};

const typeIcons = {
  earthquake: AlertTriangle,
  flood: Waves,
  fire: Flame,
  storm: Wind,
  general: Cloud,
};

const severityLabels = {
  critical: "CRITICAL",
  warning: "WARNING",
  moderate: "MODERATE",
  info: "INFO",
};

export function AlertCard({
  severity,
  type,
  title,
  location,
  time,
  description,
  onClick,
}: AlertCardProps) {
  const config = severityConfig[severity];
  const Icon = typeIcons[type];

  return (
    <button
      onClick={onClick}
      className={cn(
        "w-full text-left glass rounded-xl p-4 border transition-all duration-200",
        "hover:scale-[1.02] active:scale-[0.98]",
        config.border,
        severity === "critical" && "animate-alert-pulse"
      )}
    >
      <div className="flex items-start gap-3">
        <div className={cn("p-2 rounded-lg", config.badge)}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1">
            <span className={cn("text-xs font-bold px-2 py-0.5 rounded", config.badge)}>
              {severityLabels[severity]}
            </span>
            <span className="text-xs text-muted-foreground flex items-center gap-1">
              <Clock className="w-3 h-3" />
              {time}
            </span>
          </div>
          <h3 className="font-semibold text-foreground truncate">{title}</h3>
          <p className="text-sm text-muted-foreground truncate">{location}</p>
          <p className="text-sm text-muted-foreground/80 mt-2 line-clamp-2">
            {description}
          </p>
        </div>
      </div>
    </button>
  );
}