import { Home, Bell, MapPin, Settings, Shield } from "lucide-react";
import { cn } from "@/lib/utils";

interface NavItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
  badge?: number;
  onClick?: () => void;
}

function NavItem({ icon, label, active, badge, onClick }: NavItemProps) {
  return (
    <button
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center gap-1 py-2 px-4 transition-colors relative",
        active ? "text-primary" : "text-muted-foreground"
      )}
    >
      <div className="relative">
        {icon}
        {badge && badge > 0 && (
          <span className="absolute -top-1 -right-1 w-4 h-4 bg-alert-critical text-alert-critical-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
            {badge > 9 ? "9+" : badge}
          </span>
        )}
      </div>
      <span className="text-[10px] font-medium">{label}</span>
    </button>
  );
}

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  alertCount?: number;
}

export function BottomNav({ activeTab, onTabChange, alertCount }: BottomNavProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 glass border-t border-border safe-area-bottom z-50">
      <div className="flex items-center justify-around max-w-lg mx-auto">
        <NavItem
          icon={<Home className="w-5 h-5" />}
          label="Home"
          active={activeTab === "home"}
          onClick={() => onTabChange("home")}
        />
        <NavItem
          icon={<Bell className="w-5 h-5" />}
          label="Alerts"
          active={activeTab === "alerts"}
          badge={alertCount}
          onClick={() => onTabChange("alerts")}
        />
        <NavItem
          icon={<Shield className="w-5 h-5" />}
          label="Safety"
          active={activeTab === "safety"}
          onClick={() => onTabChange("safety")}
        />
        <NavItem
          icon={<MapPin className="w-5 h-5" />}
          label="Map"
          active={activeTab === "map"}
          onClick={() => onTabChange("map")}
        />
        <NavItem
          icon={<Settings className="w-5 h-5" />}
          label="Settings"
          active={activeTab === "settings"}
          onClick={() => onTabChange("settings")}
        />
      </div>
    </nav>
  );
}