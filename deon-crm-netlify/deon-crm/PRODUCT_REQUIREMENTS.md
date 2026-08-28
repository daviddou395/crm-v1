# DEON CRM — Product Requirements Document V1.0

## Product goal
Every customer record must answer five questions quickly: who are they, what do they want, where did they come from, where is the deal now, and what is the next action/date.

## Primary user
Founder / owner-led B2B sales team. Future roles: admin, sales, viewer.

## V1 modules
1. Authentication
2. Dashboard
3. Customers
4. Contacts
5. Opportunities / pipeline
6. Activities & follow-ups
7. Products
8. Quotations
9. Global search
10. Basic reports
11. CSV customer export
12. Settings

## Sales pipeline
New Lead → Contacted → Qualified → Quotation → Sample → Negotiation → Won → Repeat Customer. Side outcomes: Lost, Dormant.

## Key design principles
- Company and contact are separate entities.
- Customer and opportunity are separate entities.
- Every meaningful sales interaction can generate a next follow-up date.
- Product master data can later feed quotation line items.
- Organization ID is present from day one so the database can support a team and multiple brands later.
- AI is deferred until real customer data exists.

## V1.5
Quotation line-item editor, PDF quotation generation, attachments, task completion, pipeline drag/drop, CSV import, duplicate detection, contact/customer editing.

## V2
Email sync, WhatsApp/WeChat notes workflow, team permissions, audit log, custom fields, dashboards by salesperson, customer reactivation rules.

## V3 / AI
Customer summaries, lead scoring, next-best-action, follow-up email drafting, pipeline risk analysis, semantic search, forecast assistant.
