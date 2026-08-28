# DEON CRM agent instructions

Read `PRODUCT_REQUIREMENTS.md` before changing business behavior and `CODEX_TASKS.md` before starting feature work.

## Product boundary
DEON CRM is a focused B2B sales CRM for an owner-led outdoor-products business. Keep V1 centered on customers, contacts, opportunities, follow-ups, products and quotations. Do not turn it into inventory, accounting, purchasing, manufacturing or logistics ERP unless the product requirements explicitly change.

## Architecture
- Next.js App Router + TypeScript.
- Supabase PostgreSQL, Auth and RLS.
- Use `@supabase/ssr` for cookie-based session handling.
- Keep mutations in Server Actions unless an API route is clearly more appropriate.
- Every business table must remain organization-scoped.
- Never weaken RLS to make a feature easier to implement.

## Sales model invariants
- A customer is a company; a contact is a person and belongs to a customer.
- An opportunity represents one potential deal and belongs to a customer.
- Activities are the historical interaction timeline; `next_follow_up_at` is actionable work.
- Marking a follow-up done must preserve activity history.
- Quotation and opportunity statuses are controlled vocabularies defined by the schema/constants.

## Development workflow
1. Implement one backlog task at a time.
2. Keep changes small and scoped.
3. Run `npm run lint` and `npm run build` before declaring work complete.
4. For schema changes, add a new migration; do not rewrite production migrations after deployment.
5. Test RLS for same-organization access and cross-organization denial.
6. Prefer readable code over clever abstractions.

## Security
Treat customer/contact data as confidential business data. Never log credentials, auth tokens or full sensitive payloads. Do not use service-role keys in browser code. Validate imports and all server-side mutations.
