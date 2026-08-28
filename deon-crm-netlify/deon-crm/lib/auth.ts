import { createClient } from "@/lib/supabase/server";

export async function getCurrentOrgId() {
  const supabase = await createClient();
  const { data: { user }, error: userError } = await supabase.auth.getUser();
  if (userError || !user) throw new Error("Not authenticated");
  const { data: profile, error } = await supabase
    .from("profiles")
    .select("organization_id")
    .eq("id", user.id)
    .single();
  if (error || !profile) throw new Error("CRM profile not found");
  return { supabase, organizationId: profile.organization_id, user };
}
