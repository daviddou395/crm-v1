"use server";
import { getCurrentOrgId } from "@/lib/auth";
import { revalidatePath } from "next/cache";
export async function createContact(formData: FormData) {
  const {supabase,organizationId}=await getCurrentOrgId(); const customerId=String(formData.get("customer_id")||"");
  const {error}=await supabase.from("contacts").insert({organization_id:organizationId,customer_id:customerId,first_name:String(formData.get("first_name")||""),last_name:String(formData.get("last_name")||""),job_title:String(formData.get("job_title")||"")||null,email:String(formData.get("email")||"")||null,phone:String(formData.get("phone")||"")||null,whatsapp:String(formData.get("whatsapp")||"")||null,is_primary:formData.get("is_primary")==="on"});
  if(error) throw new Error(error.message); revalidatePath(`/customers/${customerId}`); revalidatePath("/contacts");
}
