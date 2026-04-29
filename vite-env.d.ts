import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import { Activity as ActivityIcon, Loader2 } from "lucide-react";

const ActionBadge = ({ action }: { action: string }) => {
  const colors: Record<string, string> = {
    signin: "bg-primary/15 text-primary border-primary/30",
    signup: "bg-secondary/15 text-secondary-glow border-secondary/30",
    create: "bg-[hsl(var(--success))]/15 text-[hsl(var(--success))] border-[hsl(var(--success))]/30",
    delete: "bg-destructive/15 text-destructive border-destructive/30",
    reveal: "bg-warning/15 text-warning border-warning/30",
    copy: "bg-muted text-muted-foreground border-border",
  };
  return (
    <span className={`text-xs font-mono px-2 py-0.5 rounded-md border ${colors[action] ?? "bg-muted text-muted-foreground border-border"}`}>
      {action}
    </span>
  );
};

const Activity = () => {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      const { data } = await supabase.from("activity_logs")
        .select("*").order("created_at", { ascending: false }).limit(200);
      setLogs(data ?? []);
      setLoading(false);
    })();
  }, []);

  return (
    <div className="space-y-6">
      <header>
        <h1 className="font-display text-3xl md:text-4xl font-bold">Activity log</h1>
        <p className="text-muted-foreground mt-1">Audit trail of all actions on your vault</p>
      </header>

      {loading ? (
        <div className="flex justify-center py-20"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>
      ) : logs.length === 0 ? (
        <div className="glass-card p-16 text-center">
          <ActivityIcon className="w-12 h-12 mx-auto text-muted-foreground/50 mb-4" />
          <p className="text-muted-foreground">No activity yet.</p>
        </div>
      ) : (
        <div className="glass-card divide-y divide-border/50">
          {logs.map(log => (
            <div key={log.id} className="flex items-center gap-4 p-4 hover:bg-muted/30 transition-smooth">
              <div className="w-2 h-2 rounded-full bg-primary shrink-0 animate-pulse" />
              <ActionBadge action={log.action} />
              {log.resource_type && (
                <span className="text-sm text-muted-foreground">on <span className="text-foreground">{log.resource_type}</span></span>
              )}
              <div className="ml-auto text-xs text-muted-foreground font-mono">
                {new Date(log.created_at).toLocaleString()}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Activity;
