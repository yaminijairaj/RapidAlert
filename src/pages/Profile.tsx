import { useEffect, useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Profile() {
	const { toast } = useToast();
	const [user, setUser] = useState<{ name: string; phone: string; email?: string; role?: string; medical?: { bloodGroup?: string; allergies?: string; conditions?: string } } | null>(null);
	const [editingMedical, setEditingMedical] = useState(false);
	const [bloodGroup, setBloodGroup] = useState("");
	const [allergies, setAllergies] = useState("");
	const [conditions, setConditions] = useState("");
	const [missingName, setMissingName] = useState("");
	const [missingLocation, setMissingLocation] = useState("");
	const [missingContact, setMissingContact] = useState("");

	useEffect(() => {
		try {
			const raw = localStorage.getItem("currentUser");
			if (raw) setUser(JSON.parse(raw));
		} catch {}
	}, []);

	const signOut = () => {
		try {
			localStorage.removeItem("currentUser");
		} catch {}
		window.location.href = "/";
	};

	if (!user) {
		return (
			<main className="min-h-screen flex items-center justify-center">
				<div className="p-6 glass rounded-xl">No profile found. Please sign up first.</div>
			</main>
		);
	}

	return (
		<main className="min-h-screen bg-background flex items-start justify-center py-8">
			<div className="w-full max-w-md p-6 glass rounded-xl border">
				<h2 className="text-lg font-semibold text-foreground mb-2">My Profile</h2>
				<p className="text-xs text-muted-foreground mb-4">{user.role ?? "User"}</p>

				<div className="space-y-3">
					<div>
						<div className="text-xs text-muted-foreground">Full name</div>
						<div className="font-medium">{user.name}</div>
					</div>
					<div>
						<div className="text-xs text-muted-foreground">Phone</div>
						<div className="font-medium">{user.phone}</div>
					</div>
					<div>
						<div className="text-xs text-muted-foreground">Email</div>
						<div className="font-medium">{user.email ?? "-"}</div>
					</div>
				</div>

				{/* Medical details */}
				<div className="mt-6">
					<h3 className="text-sm font-semibold mb-2">Medical Details</h3>
					{!editingMedical ? (
						<div className="space-y-2">
							<div className="text-xs text-muted-foreground">Blood group</div>
							<div className="font-medium">{user.medical?.bloodGroup ?? "-"}</div>
							<div className="text-xs text-muted-foreground">Allergies</div>
							<div className="font-medium">{user.medical?.allergies ?? "-"}</div>
							<div className="text-xs text-muted-foreground">Medical conditions</div>
							<div className="font-medium">{user.medical?.conditions ?? "-"}</div>
							<div className="mt-3 flex gap-2">
								<button
									onClick={() => {
										setBloodGroup(user.medical?.bloodGroup ?? "");
										setAllergies(user.medical?.allergies ?? "");
										setConditions(user.medical?.conditions ?? "");
										setEditingMedical(true);
									}}
									className="py-2 px-3 rounded-md bg-primary text-primary-foreground"
								>
									Edit Medical Details
								</button>
							</div>
						</div>
					) : (
						<form
							onSubmit={(e) => {
								e.preventDefault();
								const updated = { ...user, medical: { bloodGroup, allergies, conditions } };
								try {
									localStorage.setItem("currentUser", JSON.stringify(updated));
								} catch {}
								// update users list as well
								try {
									const raw = localStorage.getItem("users");
									const arr = raw ? JSON.parse(raw) : [];
									const idx = arr.findIndex((u: any) => u.phone === updated.phone);
									if (idx >= 0) {
										arr[idx] = updated;
										localStorage.setItem("users", JSON.stringify(arr));
									}
								} catch {}
								setUser(updated);
								setEditingMedical(false);
								toast({ title: "Saved", description: "Medical details updated." });
							}}
							className="space-y-2"
						>
							<input value={bloodGroup} onChange={(e) => setBloodGroup(e.target.value)} placeholder="Blood group" className="w-full p-2 rounded-md bg-secondary border border-border" />
							<input value={allergies} onChange={(e) => setAllergies(e.target.value)} placeholder="Allergies (comma separated)" className="w-full p-2 rounded-md bg-secondary border border-border" />
							<input value={conditions} onChange={(e) => setConditions(e.target.value)} placeholder="Medical conditions" className="w-full p-2 rounded-md bg-secondary border border-border" />
							<div className="flex gap-2">
								<button type="submit" className="flex-1 py-2 rounded-md bg-primary text-primary-foreground">Save</button>
								<button type="button" onClick={() => setEditingMedical(false)} className="py-2 px-3 rounded-md bg-secondary text-secondary-foreground">Cancel</button>
							</div>
						</form>
					)}
				</div>

				{/* Report missing case */}
				<div className="mt-6">
					<h3 className="text-sm font-semibold mb-2">Report Missing Case</h3>
					<p className="text-xs text-muted-foreground mb-2">Report a missing person to authorities and volunteers.</p>
					<form
						onSubmit={(e) => {
							e.preventDefault();
							if (!missingName.trim() || !missingLocation.trim()) {
								toast({ title: "Missing info", description: "Please enter name and last seen location.", variant: "destructive" });
								return;
							}
							const report = { id: Date.now().toString(), name: missingName, location: missingLocation, contact: missingContact, reportedBy: user.name, time: new Date().toISOString() };
							try {
								const raw = localStorage.getItem("missingReports");
								const arr = raw ? JSON.parse(raw) : [];
								arr.unshift(report);
								localStorage.setItem("missingReports", JSON.stringify(arr));
							} catch {}
							setMissingName("");
							setMissingLocation("");
							setMissingContact("");
							toast({ title: "Reported", description: "Missing case submitted." });
						}}
						className="space-y-2"
					>
						<input value={missingName} onChange={(e) => setMissingName(e.target.value)} placeholder="Missing person's name" className="w-full p-2 rounded-md bg-secondary border border-border" />
						<input value={missingLocation} onChange={(e) => setMissingLocation(e.target.value)} placeholder="Last seen location" className="w-full p-2 rounded-md bg-secondary border border-border" />
						<input value={missingContact} onChange={(e) => setMissingContact(e.target.value)} placeholder="Contact (optional)" className="w-full p-2 rounded-md bg-secondary border border-border" />
						<div className="flex gap-2">
							<button type="submit" className="flex-1 py-2 rounded-md bg-alert-critical text-alert-critical-foreground">Submit Report</button>
							<button type="button" onClick={() => { setMissingName(""); setMissingLocation(""); setMissingContact(""); }} className="py-2 px-3 rounded-md bg-secondary text-secondary-foreground">Clear</button>
						</div>
					</form>
				</div>

				<div className="mt-6 flex gap-2">
					<button onClick={signOut} className="flex-1 py-2 rounded-md bg-secondary text-secondary-foreground">
						Sign out
					</button>
					<button onClick={() => (window.location.href = "/")} className="py-2 px-3 rounded-md bg-primary text-primary-foreground">
						Dashboard
					</button>
				</div>
			</div>
		</main>
	);
}
