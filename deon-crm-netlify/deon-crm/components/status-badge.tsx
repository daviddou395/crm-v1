export function StatusBadge({ value }: { value: string }) {
  const cls = value === "Won" || value === "Active" || value === "Accepted" ? "green" : value === "Lost" || value === "Overdue" || value === "Rejected" ? "red" : value === "Quotation" || value === "Negotiation" ? "amber" : "";
  return <span className={`badge ${cls}`}>{value}</span>;
}
