"use server";
import { getCurrentOrgId } from "@/lib/auth";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createCustomer(formData: FormData) {
  const { supabase, organizationId, user } = await getCurrentOrgId();
  const payload = {
    organization_id: organizationId,
    company_name: String(formData.get("company_name")||""), country: String(formData.get("country")||"") || null,
    website: String(formData.get("website")||"") || null, customer_type: String(formData.get("customer_type")||"") || null,
    industry: String(formData.get("industry")||"") || null, lead_source: String(formData.get("lead_source")||"") || null,
    status: String(formData.get("status")||"Active"), priority: String(formData.get("priority")||"B"), brand: String(formData.get("brand")||"DEON"),
    notes: String(formData.get("notes")||"") || null, created_by: user.id,
  };
  const { data, error } = await supabase.from("customers").insert(payload).select("id").single();
  if (error) throw new Error(error.message);
  revalidatePath("/customers"); redirect(`/customers/${data.id}`);
}
