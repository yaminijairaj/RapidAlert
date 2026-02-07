import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { BottomNav } from "@/components/BottomNav";
import { StatusBanner } from "@/components/StatusBanner";
import { QuickActions } from "@/components/QuickActions";
import { AlertCard, AlertSeverity, AlertType } from "@/components/AlertCard";
import { WeatherWidget } from "@/components/WeatherWidget";
import { SafetyTips } from "@/components/SafetyTips";
import { AlertAdminButton } from "@/components/AlertAdminButton";

interface Alert {
  id: string;
  severity: AlertSeverity;
  type: AlertType;
  title: string;
  location: string;
  time: string;
  description: string;
}

const mockAlerts: Alert[] = [
  {
    id: "1",
    severity: "critical",
    type: "storm",
    title: "High Landslide Risk",
    location: "Meppadi, Wayanad",
    time: "10 min ago",
    description: "Critical Soil Saturation (92%) detected with continuous heavy rainfall (45mm/hr). Immediate evacuation advised.",
  },
  {
    id: "2",
    severity: "warning",
    type: "general",
    title: "Soil Instability Warning",
    location: "Munnar, Idukki",
    time: "1 hour ago",
    description: "Soil Moisture Capacity exceeding 85%. Moderate rainfall continuing. Land movements detected on eastern slopes.",
  },
  {
    id: "3",
    severity: "moderate",
    type: "storm",
    title: "Heavy Rainfall Alert",
    location: "Ranni, Pathanamthitta",
    time: "3 hours ago",
    description: "Sustained rainfall of 30mm/hr. Soil capacity at 70%. Monitoring for potential slope failures.",
  },
  {
    id: "4",
    severity: "info",
    type: "general",
    title: "Precautionary Advisory",
    location: "Vagamon, Kottayam",
    time: "5 hours ago",
    description: "Soil moisture levels rising (60%). Residents in hilly areas should stay alert for further updates.",
  },
  {
    id: "5",
    severity: "warning",
    type: "flood",
    title: "Flash Flood Warning",
    location: "Nilambur, Malappuram",
    time: "Yesterday",
    description: "Rapid runoff detected due to saturated soil. increased risk of mudslides along river banks.",
  },
  {
    id: "6",
    severity: "moderate",
    type: "general",
    title: "Slope Stability Monitor",
    location: "Vythiri, Wayanad",
    time: "2 days ago",
    description: "Geological survey indicates minor soil shifts. Rainfall has subsided, but soil capacity remains critical.",
  },
];

const Index = () => {
  const [activeTab, setActiveTab] = useState("home");
  const [currentUser, setCurrentUser] = useState<{ name: string; phone: string; email?: string; role?: string } | null>(null);
  const [missingReports, setMissingReports] = useState<any[]>([]);
  const [usersList, setUsersList] = useState<any[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("currentUser");
      if (raw) setCurrentUser(JSON.parse(raw));
    } catch { }

    try {
      const mr = localStorage.getItem("missingReports");
      if (mr) setMissingReports(JSON.parse(mr));
    } catch { }

    try {
      const ur = localStorage.getItem("users");
      if (ur) setUsersList(JSON.parse(ur));
    } catch { }
  }, []);

  const activeAlerts = mockAlerts.filter(
    (alert) => alert.severity === "critical" || alert.severity === "warning"
  );

  return (
    <div className="min-h-screen bg-background pb-20">
      <Header alertCount={activeAlerts.length} />

      <main className="container max-w-lg mx-auto px-4 py-4 space-y-6 animate-fade-in">
        {activeTab === "home" && (
          <>
            {/* Status Banner */}
            <StatusBanner
              level={activeAlerts.length > 0 ? "warning" : "safe"}
              message={
                activeAlerts.length > 0
                  ? `${activeAlerts.length} active alert${activeAlerts.length > 1 ? "s" : ""} in your area`
                  : "No active emergencies in your area"
              }
            />

            {/* Quick Actions */}
            <section>
              <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                Quick Actions
              </h2>
              <QuickActions />
            </section>

            {/* Signed-in user summary */}
            {currentUser && (
              <section>
                <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">Signed In</h2>
                <div className="p-3 bg-secondary rounded-md flex items-center justify-between">
                  <div>
                    <div className="text-sm font-medium">{currentUser.name}</div>
                    <div className="text-xs text-muted-foreground">{currentUser.role ?? "User"} - {currentUser.phone}</div>
                  </div>
                  <div>
                    <button onClick={() => (window.location.href = "/profile")} className="py-1 px-3 rounded-md bg-primary text-primary-foreground text-sm">Profile</button>
                  </div>
                </div>
              </section>
            )}

            {/* Alert Admin Button */}
            <section>
              <AlertAdminButton />
            </section>

            {/* Weather Widget */}
            <section>
              <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3">
                Current Conditions
              </h2>
              <WeatherWidget />
            </section>

            {/* Active Alerts */}
            <section>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Recent Alerts
                </h2>
                <button className="text-xs text-primary font-medium hover:underline">
                  View All
                </button>
              </div>
              <div className="space-y-3">
                {mockAlerts.map((alert) => (
                  <AlertCard
                    key={alert.id}
                    severity={alert.severity}
                    type={alert.type}
                    title={alert.title}
                    location={alert.location}
                    time={alert.time}
                    description={alert.description}
                  />
                ))}
              </div>
            </section>

            {/* Safety Resources */}
            <section>
              <div className="flex items-center justify-between mb-3">
                <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Safety Resources
                </h2>
                <button className="text-xs text-primary font-medium hover:underline">
                  More
                </button>
              </div>
              <SafetyTips />
            </section>
          </>
        )}

        {activeTab === "alerts" && (
          <section className="min-h-[65vh] flex flex-col">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Alerts
              </h2>
              <button className="text-xs text-primary font-medium hover:underline">
                Filter
              </button>
            </div>
            <div className="p-3 bg-secondary rounded-md text-sm text-muted-foreground">
              Showing recent activity in your area.
            </div>

            <div className="mt-auto pt-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                  Recent Alerts
                </h3>
                <button className="text-xs text-primary font-medium hover:underline">
                  View All
                </button>
              </div>
              <div className="space-y-3">
                {mockAlerts.map((alert) => (
                  <AlertCard
                    key={alert.id}
                    severity={alert.severity}
                    type={alert.type}
                    title={alert.title}
                    location={alert.location}
                    time={alert.time}
                    description={alert.description}
                  />
                ))}
              </div>
            </div>
          </section>
        )}

        {activeTab === "safety" && (
          <section>
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                Safety Resources
              </h2>
              <button className="text-xs text-primary font-medium hover:underline">
                More
              </button>
            </div>
            <SafetyTips />
          </section>
        )}

        {activeTab === "map" && (
          <section className="p-3 bg-secondary rounded-md text-sm text-muted-foreground">
            Map view is coming soon.
          </section>
        )}

        {activeTab === "settings" && (
          <section className="p-3 bg-secondary rounded-md text-sm text-muted-foreground">
            Settings will be available here.
          </section>
        )}
      </main>

      <BottomNav
        activeTab={activeTab}
        onTabChange={setActiveTab}
        alertCount={activeAlerts.length}
      />
    </div>
  );
};

export default Index;
