import { createCustomer } from "@/app/actions/customer";
import { leadSources } from "@/lib/constants";
export function CustomerForm() {
  return <form action={createCustomer} className="card card-pad form-grid">
    <div className="field"><label>Company name *</label><input name="company_name" required/></div>
    <div className="field"><label>Country</label><input name="country" placeholder="Germany"/></div>
    <div className="field"><label>Website</label><input name="website" placeholder="https://..."/></div>
    <div className="field"><label>Customer type</label><select name="customer_type"><option>Distributor</option><option>Importer</option><option>Retailer</option><option>Brand</option><option>OEM Customer</option><option>Project Customer</option><option>Other</option></select></div>
    <div className="field"><label>Industry</label><input name="industry" defaultValue="Outdoor Equipment"/></div>
    <div className="field"><label>Lead source</label><select name="lead_source"><option value="">Select...</option>{leadSources.map(x=><option key={x}>{x}</option>)}</select></div>
    <div className="field"><label>Status</label><select name="status"><option>Active</option><option>Prospect</option><option>Dormant</option><option>Lost</option></select></div>
    <div className="field"><label>Priority</label><select name="priority"><option value="A">A — High Potential</option><option value="B">B — Medium Potential</option><option value="C">C — Low Potential</option><option value="D">D — Low Priority</option></select></div>
    <div className="field"><label>Business / Brand</label><input name="brand" defaultValue="DEON"/></div>
    <div className="field full"><label>Notes</label><textarea name="notes"/></div>
    <div className="form-actions"><button className="btn btn-primary">Create customer</button></div>
  </form>;
}
