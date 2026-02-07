import { Shield, Droplets, Flame, Wind, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SafetyTipProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  color: string;
  onClick?: () => void;
}

function SafetyTip({ icon, title, description, color, onClick }: SafetyTipProps) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 p-3 glass rounded-xl w-full text-left hover:bg-secondary/50 transition-colors"
    >
      <div className={cn("p-2 rounded-lg", color)}>
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="text-sm font-semibold text-foreground">{title}</h4>
        <p className="text-xs text-muted-foreground truncate">{description}</p>
      </div>
      <ChevronRight className="w-4 h-4 text-muted-foreground" />
    </button>
  );
}

export function SafetyTips() {
  return (
    <div className="space-y-2">
      <SafetyTip
        icon={<Shield className="w-4 h-4 text-primary" />}
        title="Emergency Kit"
        description="Essential supplies checklist"
        color="bg-primary/20"
      />
      <SafetyTip
        icon={<Droplets className="w-4 h-4 text-alert-info" />}
        title="Landslide Risk"
        description="Actions to take when landslide risk is high"
        color="bg-alert-info/20"
      />
      <SafetyTip
        icon={<Flame className="w-4 h-4 text-alert-critical" />}
        title="Landslide Evacuation"
        description="Evacuation procedures and high-ground routes"
        color="bg-alert-critical/20"
      />
      <SafetyTip
        icon={<Wind className="w-4 h-4 text-alert-warning" />}
        title="Recognize Signs"
        description="Watch for ground cracks, leaning trees, unusual sounds"
        color="bg-alert-warning/20"
      />
    </div>
  );
}