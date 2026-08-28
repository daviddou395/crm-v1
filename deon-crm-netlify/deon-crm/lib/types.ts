export type Customer = {
  id: string;
  company_name: string;
  country: string | null;
  website: string | null;
  customer_type: string | null;
  industry: string | null;
  lead_source: string | null;
  status: string;
  priority: string;
  brand: string;
  owner_name?: string | null;
  created_at: string;
};

export type Opportunity = {
  id: string;
  name: string;
  customer_id: string;
  customer?: { company_name: string } | null;
  stage: string;
  estimated_value: number;
  currency: string;
  probability: number;
  expected_close_date: string | null;
  next_action: string | null;
  created_at: string;
};
