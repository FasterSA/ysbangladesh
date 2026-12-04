# Security & safeguarding checklist

The prototype has no server. Items marked **(target)** must be built before launch. The UI already reflects these behaviours so the backend has a clear contract.

## Authentication
- [ ] (target) Auth.js credentials provider, argon2id or bcrypt hashing, httpOnly + Secure + SameSite cookies
- [ ] (target) Email verification before profile publishing; single-use, time-limited reset tokens
- [ ] (target) 2FA required for admin roles
- [x] UI: password minimum length and strength meter; generic "email or password is incorrect" message

## Authorisation
- [ ] (target) Permission checks in every route handler (never trust client role state)
- [ ] (target) Scoped roles (district, division, club) enforced in queries
- [x] UI: role gates and an admin 403 state (client-side only in the prototype)

## Data protection
- [x] Email and phone are never public. Contact is shared only after an accepted connection.
- [x] Search indexes public fields only
- [x] Profile, education, business and connection visibility controls
- [ ] (target) Field-level redaction in API serialisers; private-by-default for minors

## Children & safeguarding
- [x] Age check at signup, guardian email required under 18
- [x] Under-18 members cannot take mentor or investor roles; adults cannot message minors
- [x] School club applications require institutional approval and a named safeguarding lead
- [x] Report flow with a "Safeguarding concern" category, escalated in the admin queue
- [ ] (target) Guardian consent workflow and safeguarding-lead notifications

## Integrity
- [x] Verified badge only after admin approval, with an explanation of what it means
- [x] Audit log for verification, roles, campus decisions, jury assignment and settings
- [x] Jury scores read-only once submitted; corrections need a reason and a second approver (schema)
- [ ] (target) Append-only audit table (no UPDATE or DELETE grants)

## Platform
- [ ] (target) Zod validation server-side, rate limiting, CSRF on mutations, CSP headers
- [ ] (target) File uploads: MIME sniffing, size limits, private bucket, signed URLs
- [ ] (target) Secrets only in environment variables (see `.env.example`), dependency audit in CI
- [ ] Legal review of policies. Pages are marked "draft for consultation" and claim no compliance.
