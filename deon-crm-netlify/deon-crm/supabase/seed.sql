-- Optional starter catalog. Intended for a brand-new DEON CRM project with one organization.
with target_org as (
  select organization_id from public.profiles order by created_at asc limit 1
)
insert into public.products (organization_id, sku, name, category, moq, fob_price, currency, lead_time_days, description)
select target_org.organization_id, x.sku, x.name, x.category, x.moq, x.price, 'USD', x.lead, x.description
from target_org
cross join (values
 ('DEON-AIT-01','Inflatable Camping Tent','Inflatable Tent',50,199.00,35,'Air-frame camping tent; customize size, fabric, color and logo.'),
 ('DEON-CT-01','Camping Tent','Camping Tent',100,79.00,30,'General camping tent for retail and distribution programs.'),
 ('DEON-CAR-01','Car Tail Tent','Car Tent',100,89.00,30,'Vehicle rear-connection shelter for SUV / MPV camping.'),
 ('DEON-BED-01','Inflatable Camping Mattress','Camping Bed',100,45.00,25,'Portable inflatable sleeping system for outdoor use.')
) as x(sku,name,category,moq,price,lead,description);
