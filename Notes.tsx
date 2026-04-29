import { supabase } from "@/integrations/supabase/client";

export async function logActivity(
  action: string,
  resource_type?: string,
  resource_id?: string | null,
  metadata?: Record<string, unknown>
) {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return;
  await supabase.from("activity_logs").insert({
    user_id: user.id,
    action,
    resource_type,
    resource_id: resource_id ?? null,
    metadata: metadata as never,
  });
}
