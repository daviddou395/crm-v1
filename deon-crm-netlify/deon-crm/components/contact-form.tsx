import { createContact } from "@/app/actions/contact";
export function ContactForm({customerId}:{customerId:string}) { return <form action={createContact} className="form-grid">
  <input type="hidden" name="customer_id" value={customerId}/>
  <div className="field"><label>First name *</label><input name="first_name" required/></div>
  <div className="field"><label>Last name</label><input name="last_name"/></div>
  <div className="field"><label>Job title</label><input name="job_title" placeholder="Purchasing Manager"/></div>
  <div className="field"><label>Email</label><input name="email" type="email"/></div>
  <div className="field"><label>Phone</label><input name="phone"/></div>
  <div className="field"><label>WhatsApp</label><input name="whatsapp"/></div>
  <div className="field full"><label><input name="is_primary" type="checkbox" style={{marginRight:8}}/> Primary contact</label></div>
  <div className="form-actions"><button className="btn btn-primary">Add contact</button></div>
</form> }
