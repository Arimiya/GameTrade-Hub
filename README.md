# GameTrust Account Marketplace

Professional full-stack scaffold for a secure gaming-account marketplace with escrow-style payments, 5% admin commission, buyer/seller/admin roles, listing moderation, wallets, disputes, messaging safety, and Ghana-friendly payment support.

## Stack

- Next.js App Router
- React + TypeScript
- Tailwind CSS
- Prisma ORM
- PostgreSQL or Supabase Postgres
- Paystack-ready payment API scaffold

## First Commands

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:3000
```

## Environment

Copy `.env.example` to `.env` and set:

```text
DATABASE_URL
JWT_SECRET
ENCRYPTION_KEY
PAYSTACK_SECRET_KEY
ADMIN_COMMISSION_RATE=0.05
ADMIN_PAYOUT_MOMO=0550164094
```

## Database

The Prisma schema includes:

- Users, profiles, roles, verification status
- Game categories
- Listings and listing media
- Wishlist
- Orders and escrow status
- Payments
- 5% admin commissions
- Wallets
- Withdrawals
- Messages
- Disputes and evidence
- Reviews
- Reports
- Notifications
- Admin settings
- Admin action logs

Run after setting `DATABASE_URL`:

```bash
npm run prisma:generate
npm run prisma:migrate
```

## Security Rules

- Do not expose Gmail passwords, recovery emails, phone numbers, backup codes, or verification codes in public listings.
- Sensitive transfer instructions should only be submitted after successful escrow payment.
- Encrypt transfer details before storing them.
- Buyers and sellers should complete all payments inside the platform.
- Admin accounts should require two-factor authentication.
- All admin decisions should be audit logged.
- Payment webhooks must be verified before marking payments successful.
- Seller balance should only update after buyer confirmation, inspection expiry, or dispute resolution.

## Commission Logic

The default admin payout/mobile money number is:

```text
0550164094
```

For every completed trade:

```text
Admin commission: 5%
Seller receives: 95%
```

Example:

```text
Total: GHS 100
Admin: GHS 5
Seller: GHS 95
```

## Next Implementation Steps

1. Connect Prisma to Supabase Postgres.
2. Replace API placeholders with database reads/writes.
3. Add session cookies or JWT middleware.
4. Add Paystack initialize and webhook verification.
5. Add file uploads for listing screenshots and proof videos.
6. Add admin listing approval workflow.
7. Add encrypted order transfer page.
8. Add wallet withdrawal approval.
9. Add dispute evidence upload.
10. Add real notifications.
