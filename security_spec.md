# Jalur Security Specification (Phase 0)

## 1. Data Invariants
1. A `UserProfile` document at `/users/{userId}` can only be read, created, or updated by the verified authenticated user whose `request.auth.uid == userId`. No listing of `/users` is permitted to prevent PII leakage.
2. A `JobApplication` document at `/users/{userId}/applications/{applicationId}` cannot exist without an existing parent `/users/{userId}` profile document (`exists(...)`).
3. Every `JobApplication` must carry `ownerId == userId == request.auth.uid`. `ownerId`, `ticketNo`, and `createdAt` are immutable after creation.
4. All writes require `request.auth != null && request.auth.token.email_verified == true`.
5. All strings have explicit `.size()` bounds (`company`/`role` 1..120, `notes` <= 2000, `jobUrl` <= 500, dates <= 20 matching YYYY-MM-DD or empty).
6. `route` is strictly bounded (`size() >= 1 && size() <= 12`) and validates structure of its entries.
7. `createdAt` and `updatedAt` are strictly enforced against `request.time`.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return PERMISSION_DENIED)
1. **Unauthenticated Read**: Read `/users/u1/applications/app1` with `auth == null`.
2. **Unverified Email Write**: Create `/users/u1` with `auth.token.email_verified == false`.
3. **Cross-Tenant Read (PII Leak)**: User `u2` calls `get(/users/u1)`.
4. **Cross-Tenant List**: User `u2` calls `list(/users/u1/applications)`.
5. **User Enumeration**: Any user calls `list(/users)`.
6. **Shadow Field Injection**: Create application with extra ghost field `isVerified: true` or `admin: true`.
7. **Identity Spoofing**: User `u2` creates `/users/u2/applications/a1` with `ownerId: "u1"`.
8. **Orphaned Application**: Create `/users/u1/applications/a1` before `/users/u1` exists.
9. **ID Poisoning**: Create `/users/u1/applications/bad$id..with..slashes_or_1500_chars`.
10. **Denial-of-Wallet String Bloat**: Update `notes` with a 50,000-character string or `company` with empty string `""`.
11. **Immutable Field Tampering**: Update `createdAt`, `ownerId`, or `ticketNo` on an existing application.
12. **Client Timestamp Forgery**: Create or update an application with a backdated `createdAt` or `updatedAt != request.time`.
