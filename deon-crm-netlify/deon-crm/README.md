# DEON CRM V1

A focused B2B CRM starter for DEON Outdoor: customers, contacts, opportunities, follow-ups, products, quotations, search and basic reporting.

## Stack
- Next.js App Router + TypeScript
- Tailwind CSS
- Supabase Auth + PostgreSQL + Row Level Security
- `@supabase/ssr` cookie-based authentication
- Vercel-ready

## 1. Create Supabase
Create a Supabase project. In SQL Editor run:

`supabase/migrations/001_initial.sql`

## 2. Configure environment
Copy `.env.example` to `.env.local` and add the Project URL and Publishable key from Supabase Connect.

## 3. Install and run
```bash
npm install
npm run dev
```
Open `http://localhost:3000`.

## 4. Configure signup confirmation
If Supabase email confirmation is enabled, set the Confirm signup email template link to:

```text
{{ .SiteURL }}/auth/confirm?token_hash={{ .TokenHash }}&type=email
```

Set the Supabase Site URL to your local/deployed CRM URL. The included `/auth/confirm` route exchanges the token hash for the SSR session.

## 5. Create the first account
Use the login page's **Create first account** button. The database trigger automatically creates a DEON Outdoor organization and owner profile.

## 6. Optional product seed
After creating the first account, run `supabase/seed.sql` in the Supabase SQL Editor, or simply add products from the UI. The seed targets the first organization in a brand-new project.

## Current V1 capabilities
- Email/password sign-up and sign-in
- Organization-scoped RLS
- Dashboard KPIs
- Customer list + creation + detailed customer workspace
- Multiple contacts per customer
- Multiple opportunities per customer
- Pipeline Kanban view with stage changes
- Activity timeline and next-follow-up dates
- Overdue follow-up list with completion action
- Product master
- Quotation tracking with status updates
- Global search
- Lead-source / country / pipeline reports
- Customer CSV import + export (`/api/export/customers`)

## Production checklist
Before putting real customer data into production:
- Enable MFA for owner/admin accounts.
- Review Supabase RLS policies with a security-minded developer.
- Configure backups / PITR according to your Supabase plan.
- Use a custom domain and HTTPS.
- Add audit logging before a multi-user rollout.
- Do not store highly sensitive payment credentials or secrets in CRM notes.
- Add a privacy/data retention policy appropriate to the countries you sell into.

## Recommended deployment
1. Push this folder to a private GitHub repository.
2. Import the repository in Vercel.
3. Add the two Supabase environment variables in Vercel.
4. Deploy.
5. Add your CRM custom domain (for example `crm.yourdomain.com`).

## Important scope note
This is a real V1 codebase and schema, but it is intentionally not an ERP. Inventory, purchasing, accounting, production and logistics should stay outside the first CRM release.
