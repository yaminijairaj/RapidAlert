import { Phone, MapPin, Users, FileText } from "lucide-react";
import { cn } from "@/lib/utils";

interface QuickActionProps {
  icon: React.ReactNode;
  label: string;
  variant?: "default" | "emergency";
  onClick?: () => void;
}

function QuickAction({ icon, label, variant = "default", onClick }: QuickActionProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center gap-2 p-4 rounded-xl transition-all duration-200",
        "hover:scale-105 active:scale-95",
        variant === "emergency"
          ? "bg-alert-critical text-alert-critical-foreground glow-critical"
          : "glass hover:bg-secondary/80"
      )}
    >
      {icon}
      <span className="text-xs font-medium">{label}</span>
    </button>
  );
}

export function QuickActions() {
  const handleEmergencyCall = () => {
    window.location.href = "tel:911";
  };

  return (
    <div className="grid grid-cols-4 gap-3">
      <QuickAction
        icon={<Phone className="w-6 h-6" />}
        label="Emergency"
        variant="emergency"
        onClick={handleEmergencyCall}
      />
      <QuickAction
        icon={<MapPin className="w-6 h-6" />}
        label="Shelters"
      />
      <QuickAction
        icon={<Users className="w-6 h-6" />}
        label="Family"
      />
      <QuickAction
        icon={<FileText className="w-6 h-6" />}
        label="Guides"
      />
    </div>
  );
}