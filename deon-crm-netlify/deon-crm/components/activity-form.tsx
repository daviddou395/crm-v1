import { createActivity } from "@/app/actions/activity";
import { activityTypes } from "@/lib/constants";
export function ActivityForm({customerId, opportunities}:{customerId:string; opportunities:{id:string;name:string}[]}) { return <form action={createActivity} className="form-grid">
  <input type="hidden" name="customer_id" value={customerId}/>
  <div className="field"><label>Type</label><select name="activity_type">{activityTypes.map(x=><option key={x}>{x}</option>)}</select></div>
  <div className="field"><label>Opportunity</label><select name="opportunity_id"><option value="">None</option>{opportunities.map(x=><option value={x.id} key={x.id}>{x.name}</option>)}</select></div>
  <div className="field full"><label>Subject *</label><input name="subject" required placeholder="Customer asked about custom logo printing"/></div>
  <div className="field full"><label>Notes</label><textarea name="notes"/></div>
  <div className="field"><label>Activity date</label><input name="occurred_at" type="datetime-local"/></div>
  <div className="field"><label>Next follow-up</label><input name="next_follow_up_at" type="datetime-local"/></div>
  <div className="form-actions"><button className="btn btn-primary">Save activity</button></div>
</form> }
