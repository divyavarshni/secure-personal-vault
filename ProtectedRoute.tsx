import { NavLink, useLocation } from "react-router-dom";
import { Shield, KeyRound, FileText, Activity, LogOut, Sparkles } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { cn } from "@/lib/utils";

const nav = [
  { to: "/dashboard", label: "Dashboard", icon: Sparkles },
  { to: "/vault", label: "Vault", icon: KeyRound },
  { to: "/notes", label: "Notes", icon: FileText },
  { to: "/activity", label: "Activity", icon: Activity },
];

export const AppLayout = ({ children }: { children: React.ReactNode }) => {
  const { signOut, user } = useAuth();
  const { pathname } = useLocation();

  return (
    <div className="relative min-h-screen flex w-full overflow-hidden">
      {/* Aurora blobs */}
      <div className="aurora-blob bg-primary/40 w-[500px] h-[500px] -top-32 -left-32" />
      <div className="aurora-blob bg-secondary/40 w-[600px] h-[600px] top-1/3 -right-40" style={{ animationDelay: "5s" }} />
      <div className="aurora-blob bg-primary/20 w-[400px] h-[400px] bottom-0 left-1/3" style={{ animationDelay: "10s" }} />

      {/* Sidebar */}
      <aside className="relative z-10 hidden md:flex w-64 flex-col glass border-r border-glass-border p-5">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-primary flex items-center justify-center glow-primary">
              <Shield className="w-5 h-5 text-primary-foreground" />
            </div>
          </div>
          <div>
            <h1 className="font-display font-bold text-lg leading-none">Vault</h1>
            <p className="text-xs text-muted-foreground mt-1">Secure · Encrypted</p>
          </div>
        </div>

        <nav className="flex-1 space-y-1">
          {nav.map(({ to, label, icon: Icon }) => {
            const active = pathname === to || (to !== "/dashboard" && pathname.startsWith(to));
            return (
              <NavLink
                key={to}
                to={to}
                className={cn(
                  "group flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-smooth relative",
                  active
                    ? "text-primary-foreground bg-gradient-primary glow-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
                )}
              >
                <Icon className="w-4 h-4" />
                {label}
              </NavLink>
            );
          })}
        </nav>

        <div className="glass-card p-4 mt-4">
          <p className="text-xs text-muted-foreground mb-1">Signed in as</p>
          <p className="text-sm font-medium truncate">{user?.email}</p>
          <button
            onClick={signOut}
            className="mt-3 w-full flex items-center justify-center gap-2 text-xs py-2 px-3 rounded-lg border border-border hover:border-destructive/50 hover:text-destructive transition-smooth"
          >
            <LogOut className="w-3.5 h-3.5" /> Sign out
          </button>
        </div>
      </aside>

      <main className="relative z-10 flex-1 overflow-auto">
        <div className="max-w-6xl mx-auto p-6 md:p-10 animate-fade-in">{children}</div>
      </main>
    </div>
  );
};
