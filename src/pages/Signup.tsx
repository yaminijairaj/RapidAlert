import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Signup() {
  const [role, setRole] = useState<string>("user");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const r = params.get("role");
    if (r) setRole(r);
  }, []);

  const roleLabel = (r: string) => {
    if (r === "volunteer") return "Volunteer";
    if (r === "admin") return "Admin";
    return "User";
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      toast({ title: "Missing fields", description: "Please enter name and phone.", variant: "destructive" });
      return;
    }

    setIsSubmitting(true);
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1200));
    setIsSubmitting(false);

    toast({ title: "Signed up", description: `Thanks, ${name}. Signed up as ${roleLabel(role)}.` });
    // Persist user and redirect to home
    const user = { name, phone, email, role };
    try {
      localStorage.setItem("currentUser", JSON.stringify(user));
      // also append to users list for admin view
      const raw = localStorage.getItem("users");
      const arr = raw ? JSON.parse(raw) : [];
      // avoid duplicate by phone
      const exists = arr.find((u: any) => u.phone === phone);
      if (!exists) {
        arr.unshift(user);
        localStorage.setItem("users", JSON.stringify(arr));
      }
    } catch (e) {
      // ignore
    }
    window.location.href = "/";
  };

  return (
    <main className="min-h-screen bg-background flex items-start justify-center py-8">
      <div className="w-full max-w-md p-6 glass rounded-xl border">
        <h2 className="text-lg font-semibold text-foreground mb-1">Sign up as {roleLabel(role)}</h2>
        <p className="text-xs text-muted-foreground mb-4">Create your account to receive alerts and help.</p>

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-xs text-muted-foreground">Full name</label>
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mt-1 p-2 rounded-md bg-secondary border border-border"
              placeholder="Your name"
            />
          </div>

          <div>
            <label className="text-xs text-muted-foreground">Phone</label>
            <input
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full mt-1 p-2 rounded-md bg-secondary border border-border"
              placeholder="Phone number"
            />
          </div>

          <div>
            <label className="text-xs text-muted-foreground">Email (optional)</label>
            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-1 p-2 rounded-md bg-secondary border border-border"
              placeholder="Email address"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="submit"
              disabled={isSubmitting}
              className="flex-1 py-2 rounded-md bg-primary text-primary-foreground font-medium"
            >
              {isSubmitting ? "Signing up..." : `Sign up as ${roleLabel(role)}`}
            </button>
            <button
              type="button"
              onClick={() => (window.location.href = "/")}
              className="py-2 px-3 rounded-md bg-secondary text-secondary-foreground"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
