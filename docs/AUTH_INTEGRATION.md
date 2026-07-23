# Authentication Integration

## Current phase

Sign-in and sign-up are **frontend-only** with validation (React Hook Form + Zod).  
No production identity provider is configured.

## Boundaries

- `lib/auth/types.ts` — shared types
- `lib/auth/service.ts` — `AuthService` interface
- `lib/auth/mock.ts` — development mock (clearly labeled; never stores passwords)

## Do not

- Store passwords in `localStorage` or cookies
- Claim account creation on a real server
- Enable Google / Microsoft / Apple until configured
- Expose portal or learning-platform accounts before an approved identity service exists

## Future providers

Prepare adapters for Supabase Auth, Auth0, Clerk, or a custom OIDC backend.

## Environment variables (future)

```
AUTH_PROVIDER=
AUTH_SECRET=
NEXT_PUBLIC_AUTH_ENABLED=false
```

When `NEXT_PUBLIC_AUTH_ENABLED` is false, forms validate and return an honest “backend not connected” state.
