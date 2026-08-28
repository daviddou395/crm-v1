import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { ContactForm } from "@/components/contact-form";
import { OpportunityForm } from "@/components/opportunity-form";
import { ActivityForm } from "@/components/activity-form";
import { money, shortDate } from "@/lib/format";

export default async function CustomerDetail({params}:{params:Promise<{id:string}>}){
 const {id}=await params; const supabase=await createClient();
 const [cR,contactsR,oppsR,actsR]=await Promise.all([
  supabase.from("customers").select("*").eq("id",id).single(),
  supabase.from("contacts").select("*").eq("customer_id",id).order("is_primary",{ascending:false}),
  supabase.from("opportunities").select("*").eq("customer_id",id).order("created_at",{ascending:false}),
  supabase.from("activities").select("*,opportunity:opportunities(name)").eq("customer_id",id).order("occurred_at",{ascending:false}).limit(30),
 ]);
 if(!cR.data) notFound(); const c=cR.data; const opps=oppsR.data??[];
 return <><PageHeader title={c.company_name} subtitle={[c.country,c.customer_type,c.industry].filter(Boolean).join(" · ")}/>
  <div className="grid-kpi">
   <div className="card kpi"><div className="kpi-label">Priority</div><div className="kpi-value">{c.priority}</div><div className="kpi-note">{c.status}</div></div>
   <div className="card kpi"><div className="kpi-label">Open opportunities</div><div className="kpi-value">{opps.filter((o:any)=>!["Won","Lost","Dormant"].includes(o.stage)).length}</div><div className="kpi-note">{money(opps.reduce((s:number,o:any)=>s+Number(o.estimated_value||0),0))} total</div></div>
   <div className="card kpi"><div className="kpi-label">Lead source</div><div className="kpi-value" style={{fontSize:19}}>{c.lead_source||"—"}</div><div className="kpi-note">Brand: {c.brand}</div></div>
   <div className="card kpi"><div className="kpi-label">Created</div><div className="kpi-value" style={{fontSize:19}}>{shortDate(c.created_at)}</div><div className="kpi-note">{c.website||"No website"}</div></div>
  </div>
  <div className="split"><div className="stack">
   <section className="card card-pad"><h2 className="section-title">Opportunities</h2>{opps.length?<div className="table-wrap"><table><thead><tr><th>Name</th><th>Stage</th><th>Value</th><th>Probability</th></tr></thead><tbody>{opps.map((o:any)=><tr key={o.id}><td><b>{o.name}</b><div className="muted small">{o.next_action||""}</div></td><td><StatusBadge value={o.stage}/></td><td>{money(Number(o.estimated_value),o.currency)}</td><td>{o.probability}%</td></tr>)}</tbody></table></div>:<div className="muted">No opportunities yet.</div>}</section>
   <section className="card card-pad"><h2 className="section-title">Activity timeline</h2><div className="timeline">{(actsR.data??[]).map((a:any)=><div className="timeline-item" key={a.id}><b>{a.subject}</b><div className="muted small">{a.activity_type} · {shortDate(a.occurred_at)} {a.opportunity?.name?`· ${a.opportunity.name}`:""}</div>{a.notes&&<p style={{margin:"6px 0 0",fontSize:13}}>{a.notes}</p>}{a.next_follow_up_at&&<div className="small" style={{marginTop:6}}>Next follow-up: <b>{shortDate(a.next_follow_up_at)}</b></div>}</div>)}</div></section>
  </div><aside className="stack">
   <section className="card card-pad"><h2 className="section-title">Contacts</h2>{(contactsR.data??[]).map((x:any)=><div className="metric-row" key={x.id}><div><b>{x.first_name} {x.last_name}</b><div className="muted small">{x.job_title||""}</div></div><div className="small">{x.email||x.phone||"—"}</div></div>)}</section>
   <details className="card card-pad"><summary className="section-title" style={{cursor:"pointer"}}>+ Add contact</summary><ContactForm customerId={id}/></details>
   <details className="card card-pad"><summary className="section-title" style={{cursor:"pointer"}}>+ Add opportunity</summary><OpportunityForm customerId={id}/></details>
   <details className="card card-pad" open><summary className="section-title" style={{cursor:"pointer"}}>+ Log activity / follow-up</summary><ActivityForm customerId={id} opportunities={opps.map((o:any)=>({id:o.id,name:o.name}))}/></details>
  </aside></div>
 </>;
}
