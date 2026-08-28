import { createOpportunity } from "@/app/actions/opportunity";
import { pipelineStages } from "@/lib/constants";
export function OpportunityForm({customerId}:{customerId:string}) { return <form action={createOpportunity} className="form-grid">
  <input type="hidden" name="customer_id" value={customerId}/>
  <div className="field full"><label>Opportunity name *</label><input name="name" required placeholder="2026 Inflatable Tent Project"/></div>
  <div className="field"><label>Stage</label><select name="stage">{pipelineStages.map(x=><option key={x}>{x}</option>)}</select></div>
  <div className="field"><label>Probability %</label><input name="probability" type="number" min="0" max="100" defaultValue="10"/></div>
  <div className="field"><label>Estimated value</label><input name="estimated_value" type="number" step="0.01" defaultValue="0"/></div>
  <div className="field"><label>Currency</label><select name="currency"><option>USD</option><option>EUR</option><option>CNY</option><option>GBP</option></select></div>
  <div className="field"><label>Expected close</label><input name="expected_close_date" type="date"/></div>
  <div className="field full"><label>Next action</label><input name="next_action" placeholder="Send revised quotation"/></div>
  <div className="form-actions"><button className="btn btn-primary">Create opportunity</button></div>
</form> }
