-- DEON CRM V1 schema
create extension if not exists pgcrypto;

create type public.crm_role as enum ('owner','admin','sales','viewer');
create type public.customer_status as enum ('Active','Prospect','Dormant','Lost');
create type public.priority_level as enum ('A','B','C','D');
create type public.opportunity_stage as enum ('New Lead','Contacted','Qualified','Quotation','Sample','Negotiation','Won','Repeat Customer','Lost','Dormant');
create type public.quotation_status as enum ('Draft','Sent','Viewed','Negotiating','Accepted','Rejected','Expired');

create table public.organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  created_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  organization_id uuid not null references public.organizations(id) on delete cascade,
  full_name text,
  role public.crm_role not null default 'owner',
  created_at timestamptz not null default now()
);

create table public.customers (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  company_name text not null,
  country text,
  website text,
  customer_type text,
  industry text,
  lead_source text,
  status public.customer_status not null default 'Prospect',
  priority public.priority_level not null default 'B',
  brand text not null default 'DEON',
  notes text,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.contacts (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  customer_id uuid not null references public.customers(id) on delete cascade,
  first_name text not null,
  last_name text not null default '',
  job_title text,
  email text,
  phone text,
  whatsapp text,
  wechat text,
  linkedin_url text,
  is_primary boolean not null default false,
  notes text,
  created_at timestamptz not null default now()
);

create table public.products (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  sku text,
  name text not null,
  category text,
  moq integer,
  cost numeric(14,2),
  fob_price numeric(14,2),
  currency text not null default 'USD',
  lead_time_days integer,
  supplier text,
  description text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table public.opportunities (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  customer_id uuid not null references public.customers(id) on delete cascade,
  primary_contact_id uuid references public.contacts(id) on delete set null,
  name text not null,
  stage public.opportunity_stage not null default 'New Lead',
  estimated_value numeric(14,2) not null default 0,
  currency text not null default 'USD',
  probability integer not null default 10 check (probability between 0 and 100),
  expected_close_date date,
  lead_source text,
  competitor text,
  next_action text,
  owner_id uuid references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.opportunity_products (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  opportunity_id uuid not null references public.opportunities(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete restrict,
  quantity numeric(14,2) not null default 1,
  target_price numeric(14,2),
  notes text,
  unique(opportunity_id, product_id)
);

create table public.activities (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  customer_id uuid not null references public.customers(id) on delete cascade,
  contact_id uuid references public.contacts(id) on delete set null,
  opportunity_id uuid references public.opportunities(id) on delete set null,
  activity_type text not null,
  subject text not null,
  notes text,
  occurred_at timestamptz not null default now(),
  next_follow_up_at timestamptz,
  completed boolean not null default true,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table public.quotations (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  quotation_no text not null,
  customer_id uuid not null references public.customers(id) on delete cascade,
  contact_id uuid references public.contacts(id) on delete set null,
  opportunity_id uuid references public.opportunities(id) on delete set null,
  status public.quotation_status not null default 'Draft',
  currency text not null default 'USD',
  subtotal numeric(14,2) not null default 0,
  total_amount numeric(14,2) not null default 0,
  incoterm text,
  payment_terms text,
  lead_time_text text,
  valid_until date,
  notes text,
  created_by uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table public.quotation_items (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  quotation_id uuid not null references public.quotations(id) on delete cascade,
  product_id uuid references public.products(id) on delete set null,
  description text not null,
  quantity numeric(14,2) not null default 1,
  unit_price numeric(14,2) not null default 0,
  line_total numeric(14,2) generated always as (quantity * unit_price) stored,
  sort_order integer not null default 0
);

create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  customer_id uuid references public.customers(id) on delete cascade,
  opportunity_id uuid references public.opportunities(id) on delete cascade,
  title text not null,
  due_at timestamptz,
  status text not null default 'Open',
  priority public.priority_level not null default 'B',
  assigned_to uuid references auth.users(id),
  created_at timestamptz not null default now()
);

create table public.attachments (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  customer_id uuid references public.customers(id) on delete cascade,
  opportunity_id uuid references public.opportunities(id) on delete cascade,
  quotation_id uuid references public.quotations(id) on delete cascade,
  file_name text not null,
  storage_path text not null,
  mime_type text,
  created_at timestamptz not null default now()
);

create table public.tags (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.organizations(id) on delete cascade,
  name text not null,
  unique(organization_id,name)
);
create table public.customer_tags (
  customer_id uuid references public.customers(id) on delete cascade,
  tag_id uuid references public.tags(id) on delete cascade,
  primary key(customer_id,tag_id)
);

-- Prevent cross-organization parent/child references even if an ID is guessed.
create or replace function public.enforce_org_consistency() returns trigger language plpgsql as $$
declare parent_org uuid; second_org uuid; third_org uuid;
begin
  if TG_TABLE_NAME = 'contacts' then
    select organization_id into parent_org from public.customers where id=new.customer_id;
  elsif TG_TABLE_NAME = 'opportunities' then
    select organization_id into parent_org from public.customers where id=new.customer_id;
  elsif TG_TABLE_NAME = 'opportunity_products' then
    select organization_id into parent_org from public.opportunities where id=new.opportunity_id;
    select organization_id into second_org from public.products where id=new.product_id;
  elsif TG_TABLE_NAME = 'activities' then
    select organization_id into parent_org from public.customers where id=new.customer_id;
    if new.contact_id is not null then select organization_id into second_org from public.contacts where id=new.contact_id; end if;
    if new.opportunity_id is not null then select organization_id into third_org from public.opportunities where id=new.opportunity_id; end if;
  elsif TG_TABLE_NAME = 'quotations' then
    select organization_id into parent_org from public.customers where id=new.customer_id;
    if new.contact_id is not null then select organization_id into second_org from public.contacts where id=new.contact_id; end if;
    if new.opportunity_id is not null then select organization_id into third_org from public.opportunities where id=new.opportunity_id; end if;
  elsif TG_TABLE_NAME = 'quotation_items' then
    select organization_id into parent_org from public.quotations where id=new.quotation_id;
    if new.product_id is not null then select organization_id into second_org from public.products where id=new.product_id; end if;
  elsif TG_TABLE_NAME = 'tasks' then
    if new.customer_id is not null then select organization_id into parent_org from public.customers where id=new.customer_id; end if;
    if new.opportunity_id is not null then select organization_id into second_org from public.opportunities where id=new.opportunity_id; end if;
    if new.assigned_to is not null then select organization_id into third_org from public.profiles where id=new.assigned_to; end if;
  elsif TG_TABLE_NAME = 'attachments' then
    if new.customer_id is not null then select organization_id into parent_org from public.customers where id=new.customer_id; end if;
    if new.opportunity_id is not null then select organization_id into second_org from public.opportunities where id=new.opportunity_id; end if;
    if new.quotation_id is not null then select organization_id into third_org from public.quotations where id=new.quotation_id; end if;
  end if;
  if parent_org is not null and parent_org is distinct from new.organization_id then raise exception 'Cross-organization reference blocked'; end if;
  if second_org is not null and second_org is distinct from new.organization_id then raise exception 'Cross-organization reference blocked'; end if;
  if third_org is not null and third_org is distinct from new.organization_id then raise exception 'Cross-organization reference blocked'; end if;
  return new;
end; $$;

create trigger contacts_org_guard before insert or update on public.contacts for each row execute function public.enforce_org_consistency();
create trigger opportunities_org_guard before insert or update on public.opportunities for each row execute function public.enforce_org_consistency();
create trigger opportunity_products_org_guard before insert or update on public.opportunity_products for each row execute function public.enforce_org_consistency();
create trigger activities_org_guard before insert or update on public.activities for each row execute function public.enforce_org_consistency();
create trigger quotations_org_guard before insert or update on public.quotations for each row execute function public.enforce_org_consistency();
create trigger quotation_items_org_guard before insert or update on public.quotation_items for each row execute function public.enforce_org_consistency();
create trigger tasks_org_guard before insert or update on public.tasks for each row execute function public.enforce_org_consistency();
create trigger attachments_org_guard before insert or update on public.attachments for each row execute function public.enforce_org_consistency();

-- Useful indexes
create index customers_org_company_idx on public.customers(organization_id, company_name);
create index contacts_customer_idx on public.contacts(customer_id);
create index opportunities_customer_stage_idx on public.opportunities(customer_id, stage);
create index activities_followup_idx on public.activities(organization_id, next_follow_up_at) where next_follow_up_at is not null;
create index quotations_customer_idx on public.quotations(customer_id);

-- Automatically create an organization/profile for a new Auth user.
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$
declare org_id uuid;
begin
  insert into public.organizations(name) values ('DEON Outdoor') returning id into org_id;
  insert into public.profiles(id, organization_id, full_name, role)
  values (new.id, org_id, coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email,'@',1)), 'owner');
  return new;
end; $$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute procedure public.handle_new_user();

-- Organization membership helper for RLS.
create or replace function public.current_org_id() returns uuid language sql stable security definer set search_path=public as $$
  select organization_id from public.profiles where id = auth.uid()
$$;

alter table public.organizations enable row level security;
alter table public.profiles enable row level security;
alter table public.customers enable row level security;
alter table public.contacts enable row level security;
alter table public.products enable row level security;
alter table public.opportunities enable row level security;
alter table public.opportunity_products enable row level security;
alter table public.activities enable row level security;
alter table public.quotations enable row level security;
alter table public.quotation_items enable row level security;
alter table public.tasks enable row level security;
alter table public.attachments enable row level security;
alter table public.tags enable row level security;
alter table public.customer_tags enable row level security;

create policy "org read organizations" on public.organizations for select using (id = public.current_org_id());
create policy "own profile" on public.profiles for select using (organization_id = public.current_org_id());

-- CRUD policies for org-scoped entities.
do $$
declare t text;
begin
  foreach t in array array['customers','contacts','products','opportunities','opportunity_products','activities','quotations','quotation_items','tasks','attachments','tags'] loop
    execute format('create policy "org select %1$s" on public.%1$I for select using (organization_id = public.current_org_id())',t);
    execute format('create policy "org insert %1$s" on public.%1$I for insert with check (organization_id = public.current_org_id())',t);
    execute format('create policy "org update %1$s" on public.%1$I for update using (organization_id = public.current_org_id()) with check (organization_id = public.current_org_id())',t);
    execute format('create policy "org delete %1$s" on public.%1$I for delete using (organization_id = public.current_org_id())',t);
  end loop;
end $$;

create policy "org customer tags" on public.customer_tags for all using (
  exists(select 1 from public.customers c where c.id=customer_id and c.organization_id=public.current_org_id())
  and exists(select 1 from public.tags t where t.id=tag_id and t.organization_id=public.current_org_id())
) with check (
  exists(select 1 from public.customers c where c.id=customer_id and c.organization_id=public.current_org_id())
  and exists(select 1 from public.tags t where t.id=tag_id and t.organization_id=public.current_org_id())
);
