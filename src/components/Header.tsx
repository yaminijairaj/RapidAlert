import { Bell, Menu } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState, useRef, useEffect } from "react";

interface HeaderProps {
  alertCount?: number;
}

export function Header({ alertCount }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<any>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);
  const [menuPos, setMenuPos] = useState<{ top: number; left: number; width: number } | null>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      const target = e.target as Node;
      if (menuRef.current && menuRef.current.contains(target)) return;
      if (menuButtonRef.current && menuButtonRef.current.contains(target)) return;
      setMenuOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("currentUser");
      if (raw) setCurrentUser(JSON.parse(raw));
    } catch {}

    function onStorage(e: StorageEvent) {
      if (e.key === "currentUser") {
        try {
          setCurrentUser(e.newValue ? JSON.parse(e.newValue) : null);
        } catch {
          setCurrentUser(null);
        }
      }
    }
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const goToSignup = (role: string) => {
    // navigate to signup route for the chosen role (adjust as needed)
    window.location.href = `/signup?role=${role}`;
  };

  const toggleMenu = () => {
    if (!menuOpen) {
      // open: compute button position (use viewport coords for fixed positioning)
      const btn = menuButtonRef.current;
      const menuWidth = 224;
      if (btn) {
        const rect = btn.getBoundingClientRect();
        // rect is relative to viewport; for position:fixed use viewport coords (no scroll offsets)
        const top = rect.bottom + 8;
        // align right edge of menu to button right, but keep some margin from viewport left
        const left = Math.max(8, rect.right - menuWidth);
        setMenuPos({ top, left, width: menuWidth });
      }
    }
    setMenuOpen((s) => !s);
  };

  return (
    <header className="sticky top-0 z-40 glass border-b border-border safe-area-top">
      <div className="flex items-center justify-between px-4 py-3" ref={containerRef}>
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
            <span className="text-primary-foreground font-bold text-sm">DA</span>
          </div>
          <div>
            <h1 className="text-sm font-bold text-foreground">RapidAlert</h1>
            <p className="text-[10px] text-muted-foreground">Stay Safe, Stay Informed</p>
          </div>
        </div>
        <div className="flex items-center gap-2 relative">
          <button className="relative p-2 rounded-lg hover:bg-secondary transition-colors">
            <Bell className="w-5 h-5 text-foreground" />
            {alertCount && alertCount > 0 && (
              <span className="absolute top-1 right-1 w-4 h-4 bg-alert-critical text-alert-critical-foreground text-[10px] font-bold rounded-full flex items-center justify-center">
                {alertCount > 9 ? "9+" : alertCount}
              </span>
            )}
          </button>

          <button
            ref={menuButtonRef}
            onClick={toggleMenu}
            aria-expanded={menuOpen}
            className="p-2 rounded-lg hover:bg-secondary transition-colors"
          >
            <Menu className="w-5 h-5 text-foreground" />
          </button>

          {menuOpen && menuPos && (
            <div
              ref={menuRef}
              style={{ position: "fixed", top: menuPos.top, left: menuPos.left, width: menuPos.width }}
              className="bg-popover rounded-lg shadow-lg border border-border p-2 z-50"
            >
              <div className="space-y-1">
                {currentUser ? (
                  <>
                    <div className="px-2 py-1 text-xs text-muted-foreground">Signed in as {currentUser.name}</div>
                    <button
                      onClick={() => (window.location.href = "/profile")}
                      className="w-full text-left p-2 rounded-md hover:bg-secondary/60 transition-colors"
                    >
                      My Profile
                    </button>
                    <button
                      onClick={() => {
                        try {
                          localStorage.removeItem("currentUser");
                        } catch {}
                        setCurrentUser(null);
                        window.location.href = "/";
                      }}
                      className="w-full text-left p-2 rounded-md hover:bg-secondary/60 transition-colors"
                    >
                      Sign out
                    </button>
                  </>
                ) : (
                  <>
                    <button
                      onClick={() => goToSignup("volunteer")}
                      className="w-full text-left p-2 rounded-md hover:bg-secondary/60 transition-colors"
                    >
                      Sign up as Volunteer
                    </button>
                    <button
                      onClick={() => goToSignup("admin")}
                      className="w-full text-left p-2 rounded-md hover:bg-secondary/60 transition-colors"
                    >
                      Sign up as Admin
                    </button>
                    <button
                      onClick={() => goToSignup("user")}
                      className="w-full text-left p-2 rounded-md hover:bg-secondary/60 transition-colors"
                    >
                      Sign up as User
                    </button>
                  </>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}