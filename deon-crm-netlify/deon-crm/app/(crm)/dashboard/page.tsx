import { createClient } from "@/lib/supabase/server";
import { PageHeader } from "@/components/page-header";
import { StatusBadge } from "@/components/status-badge";
import { money, shortDate } from "@/lib/format";

export default async function Dashboard() {
  const supabase = await createClient();
  const today = new Date().toISOString().slice(0,10);
  const [customersR, oppsR, quotesR, followR] = await Promise.all([
    supabase.from("customers").select("id", {count:"exact",head:true}),
    supabase.from("opportunities").select("id,name,estimated_value,currency,stage,probability,customer:customers(company_name),expected_close_date"),
    supabase.from("quotations").select("id", {count:"exact",head:true}).gte("created_at", new Date(new Date().getFullYear(),new Date().getMonth(),1).toISOString()),
    supabase.from("activities").select("id,subject,next_follow_up_at,activity_type,customer:customers(company_name)").not("next_follow_up_at","is",null).lte("next_follow_up_at", today+"T23:59:59").order("next_follow_up_at").limit(8),
  ]);
  const opps = oppsR.data ?? [];
  const active = opps.filter(o=>!["Won","Lost","Dormant"].includes(o.stage));
  const pipeline = active.reduce((s,o)=>s+Number(o.estimated_value||0),0);
  const won = opps.filter(o=>o.stage==="Won"||o.stage==="Repeat Customer").length;
  const weighted = active.reduce((s,o:any)=>s+Number(o.estimated_value||0)*(Number(o.probability||0)/100),0);

  return <>
    <PageHeader title="Dashboard" subtitle="What needs your attention today."/>
    <div className="grid-kpi">
      <div className="card kpi"><div className="kpi-label">Customers</div><div className="kpi-value">{customersR.count ?? 0}</div><div className="kpi-note">Company accounts</div></div>
      <div className="card kpi"><div className="kpi-label">Active opportunities</div><div className="kpi-value">{active.length}</div><div className="kpi-note">Excludes won / lost / dormant</div></div>
      <div className="card kpi"><div className="kpi-label">Pipeline value</div><div className="kpi-value">{money(pipeline)}</div><div className="kpi-note">Weighted: {money(weighted)}</div></div>
      <div className="card kpi"><div className="kpi-label">Won</div><div className="kpi-value">{won}</div><div className="kpi-note">Quotes this month: {quotesR.count ?? 0}</div></div>
    </div>
    <div className="grid-2">
      <section className="card card-pad"><h2 className="section-title">Today & overdue follow-ups</h2>
        <div className="table-wrap"><table><thead><tr><th>Customer</th><th>Subject</th><th>Type</th><th>Due</th></tr></thead><tbody>
          {(followR.data??[]).map((x:any)=><tr key={x.id}><td><b>{x.customer?.company_name ?? "—"}</b></td><td>{x.subject}</td><td>{x.activity_type}</td><td><StatusBadge value={new Date(x.next_follow_up_at)<new Date()?"Overdue":"Today"}/><span className="muted small" style={{marginLeft:8}}>{shortDate(x.next_follow_up_at)}</span></td></tr>)}
          {!followR.data?.length && <tr><td colSpan={4} className="muted">No due follow-ups. Create an activity with a next follow-up date.</td></tr>}
        </tbody></table></div>
      </section>
      <section className="card card-pad"><h2 className="section-title">Pipeline snapshot</h2>
        {["New Lead","Contacted","Qualified","Quotation","Sample","Negotiation"].map(stage=>{const rows=opps.filter(o=>o.stage===stage); return <div className="metric-row" key={stage}><span>{stage}</span><b>{rows.length} · {money(rows.reduce((s,o)=>s+Number(o.estimated_value||0),0))}</b></div>})}
      </section>
    </div>
    <section className="card card-pad"><h2 className="section-title">Recent opportunities</h2><div className="table-wrap"><table><thead><tr><th>Opportunity</th><th>Customer</th><th>Stage</th><th>Value</th><th>Expected close</th></tr></thead><tbody>
      {opps.slice(0,10).map((o:any)=><tr key={o.id}><td><b>{o.name}</b></td><td>{o.customer?.company_name ?? "—"}</td><td><StatusBadge value={o.stage}/></td><td>{money(Number(o.estimated_value),o.currency)}</td><td>{shortDate(o.expected_close_date)}</td></tr>)}
    </tbody></table></div></section>
  </>;
}
