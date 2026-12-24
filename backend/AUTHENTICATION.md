# MHRP LinkedIn authentication and API architecture

This document describes the implementation currently present in this repository. It distinguishes implemented behavior from configuration and production-hardening work still required.

## 1. Architecture

MHRP separates the public knowledge website from the LinkedIn integration:

- The repository-root Next.js app is statically exported for GitHub Pages. It must not contain OAuth client secrets or perform the authorization-code exchange.
- backend/ is a second Next.js application deployed as a separate Vercel project. It owns OAuth routes, the LinkedIn client secret, session handling, and authenticated API calls.
- The backend project is mhrp-linkedin-api, Root Directory backend, with verified domain https://mhrp-linkedin-api.vercel.app.
- The backend dashboard is /linkedin/; API routes are under /api/linkedin/*.

~~~mermaid
flowchart TD
  A[Browser: LinkedIn dashboard] -->|GET auth| B[Vercel Next.js backend]
  B -->|302 authorize| C[LinkedIn authorization]
  C -->|code + state| D[/api/linkedin/callback]
  D -->|code + client secret| E[LinkedIn token endpoint]
  D -->|Bearer token| F[LinkedIn UserInfo]
  D -->|Encrypted HttpOnly cookie| A
  A -->|Cookie-authenticated request| G[Protected API routes]
  G -->|Bearer token + API version| H[LinkedIn REST API]
~~~

## 2. Components

| Component | Responsibility |
|---|---|
| backend/app/linkedin/page.js | Browser dashboard; reads status, starts OAuth, requests profile/organisation/posts/analytics, and disconnects. It never reads the access token. |
| backend/app/api/linkedin/auth/route.js | Checks required environment variables, generates random OAuth state, builds the authorization URL, and sets a short-lived HttpOnly state cookie. |
| backend/app/api/linkedin/callback/route.js | Validates state, exchanges the authorization code server-to-server, calls UserInfo, constructs the session, and sets the encrypted session cookie. |
| backend/lib/linkedin.js | AES-GCM encryption/decryption, cookie/session helpers, environment validation, scope parsing, LinkedIn REST client, and error formatting. |
| backend/app/api/linkedin/status/route.js | Returns configuration and connection metadata without returning the access token. |
| backend/app/api/linkedin/disconnect/route.js | Clears the local session cookie. |
| backend/app/api/linkedin/organization/route.js | Reads organisation details when session, permission, and organisation configuration exist. |
| backend/app/api/linkedin/posts/route.js | Reads organisation posts when authorised. |
| backend/app/api/linkedin/analytics/route.js | Requests organisation share statistics for a 30-day window. |

## 3. Authorization and request flow

1. The dashboard calls GET /api/linkedin/auth.
2. The auth route checks LINKEDIN_CLIENT_ID, LINKEDIN_CLIENT_SECRET, LINKEDIN_REDIRECT_URI, and LINKEDIN_SESSION_SECRET.
3. It generates 32 random bytes (256-bit state), then redirects the browser to LinkedIn's OAuth authorization endpoint with response_type=code, client ID, exact redirect URI, state, and configured scopes.
4. LinkedIn authenticates the member and asks for consent. On approval, LinkedIn redirects to the callback with an authorization code and state. A denial is returned as an OAuth error.
5. The callback compares the returned state with the HttpOnly state cookie. Missing code, missing state, or mismatch is rejected.
6. The backend posts the code, client ID, client secret, redirect URI, and grant_type=authorization_code to LinkedIn's token endpoint. This exchange is server-to-server; the client secret never enters browser code.
7. The backend calls GET https://api.linkedin.com/v2/userinfo with Authorization: Bearer <access-token>. This retrieves the OIDC member profile fields used by the dashboard.
8. The backend creates a session containing the access token, calculated expiry, configured scope list, and a limited profile object. It encrypts the session and writes it to an HttpOnly cookie.
9. Subsequent dashboard requests are same-origin requests. The browser automatically sends the cookie; route handlers decrypt and validate the session before making LinkedIn requests.
10. Disconnect clears the local cookie. It does not currently revoke the token at LinkedIn.

## 4. Credentials, tokens, and cryptography

### Application credentials

- LINKEDIN_CLIENT_ID: application identifier.
- LINKEDIN_CLIENT_SECRET: confidential OAuth client credential. It must exist only in Vercel server environment variables. Never put it in NEXT_PUBLIC variables, frontend source, client bundles, logs, Git commits, or chat messages.
- LINKEDIN_SESSION_SECRET: independent random secret of at least 32 characters. The helper hashes it with SHA-256 to derive the 32-byte AES key.
- LINKEDIN_REDIRECT_URI: exact callback URL registered in LinkedIn Developer Portal. Scheme, hostname, path, and trailing slash must match exactly.

### OAuth state

The auth route generates 32 random bytes and stores the hexadecimal state in an HttpOnly, Secure, SameSite=Lax cookie with a ten-minute lifetime. The callback compares the query-string state to the cookie and clears the state cookie on the callback response. This mitigates login CSRF and callback substitution.

### Session encryption

The seal helper uses AES-256-GCM with a fresh 12-byte random IV for each encryption. The serialized session, IV, and authentication tag are encoded as base64url components. The unseal helper verifies the GCM authentication tag before parsing the session. A missing, tampered, undecryptable, or expired session is treated as disconnected.

The session cookie is named mhrp_linkedin_session and is configured with HttpOnly, Secure, SameSite=Lax, Path=/, and a 30-day max-age. Browser JavaScript cannot read it. The access token is not returned by the status endpoint.

Important architecture distinction: the encrypted bearer-token session is stored in a browser cookie, not in a server-side database. Encryption protects confidentiality and integrity, but the cookie remains a client-held credential that can be replayed if stolen. This is a single-browser-session design, not a multi-user session store.

### Expiration and refresh

The callback calculates expiresAt from LinkedIn's expires_in response value, falling back to one hour if absent. Every protected API route checks expiry before using the token. The cookie has a 30-day maximum age, so the effective session lifetime is the earlier of cookie expiry and token expiry. No refresh-token flow is implemented; the user must reconnect when the access token expires. Do not assume a fixed two-month token lifetime: use the actual token response and current LinkedIn app policy.

## 5. Protected API request behavior

The shared linkedinGet helper sends Authorization: Bearer <access-token>, LinkedIn-Version: <LINKEDIN_API_VERSION>, X-Restli-Protocol-Version: 2.0.0, and cache: no-store. It parses provider errors and returns them through apiError.

| Endpoint | Method | Purpose | Main access requirement |
|---|---|---|---|
| /api/linkedin/status | GET | Connection/configuration status | No token disclosure |
| /api/linkedin/auth | GET | Start OAuth | Client ID, secret, redirect URI, session secret |
| /api/linkedin/callback | GET | Complete OAuth | Valid code and matching state |
| /api/linkedin/disconnect | POST | Clear local session | Same-origin session context |
| /api/linkedin/organization | GET | Organisation details | Session, r_organization_social, organisation URN |
| /api/linkedin/posts | GET | Organisation posts | Session, r_organization_social, organisation URN |
| /api/linkedin/analytics | GET | Organisation share statistics | Session, r_organization_social, organisation URN |

The organisation routes do not grant LinkedIn permissions. LinkedIn must approve the relevant product/scopes, and the authorising member must have the required role on the organisation Page. A locally configured scope string is not proof of provider approval.

## 6. Environment configuration

The following values are configured in the Vercel project mhrp-linkedin-api for Production, Preview, and Development: the known LinkedIn Client ID, the verified callback URL, a generated sensitive session-encryption secret, and the least-privilege scopes openid profile email.

The remaining required value is LINKEDIN_CLIENT_SECRET. Set it directly in Vercel as a Sensitive environment variable; do not send it through chat or commit it to GitHub.

- LINKEDIN_CLIENT_ID: LinkedIn Developer application ID.
- LINKEDIN_CLIENT_SECRET: secret; Vercel-only.
- LINKEDIN_REDIRECT_URI: https://mhrp-linkedin-api.vercel.app/api/linkedin/callback.
- LINKEDIN_SESSION_SECRET: generated and stored as a Vercel Sensitive variable.
- LINKEDIN_SCOPES: currently openid profile email. Extend only after LinkedIn product approval.
- LINKEDIN_ORGANIZATION_URN: urn:li:organization:<numeric-id>, only when the Page is administered by the authorising member and access is approved.
- LINKEDIN_API_VERSION: a currently supported YYYYMM version, updated before sunset.

Register this exact callback URL in LinkedIn Developer Portal and configure the same URL in Vercel. The previous mhrp-beta.vercel.app host belongs to the public MHRP frontend and is not the backend callback.

## 7. Scope boundaries and product capability

- openid profile email: OIDC sign-in and basic member profile/email claims.
- w_member_social: member-authorised sharing capability. The current backend does not implement a member publishing endpoint.
- r_organization_social: organisation content reading, subject to LinkedIn product approval and Page-role requirements.
- w_organization_social: organisation publishing capability, subject to approval and Page-role requirements. No organisation publishing route is currently implemented.
- r_member_social: restricted permission; it is not requested and must not be treated as a general member-post history permission.

The current code implements profile retrieval and organisation read/analytics route scaffolding. It does not implement unrestricted personal post history, contacts/connections export, private-message access, or full social archive ingestion. The archive-import workflow on the public MHRP page remains a separate owner-supplied ZIP process.

## 8. Implementation audit: work still required before production

1. **OIDC ID-token validation:** the callback uses the documented UserInfo endpoint but does not validate the id_token returned by the token endpoint. For a full OIDC relying-party implementation, validate its signature against LinkedIn JWKS and validate issuer, audience, expiry, and nonce; generate and bind a nonce to the authorization transaction.
2. **Scope provenance:** the session currently stores configured LINKEDIN_SCOPES and the dashboard labels them “Granted scopes”. This is a configured/requested scope list, not independently verified evidence of scopes granted by LinkedIn. Rename the field/label or record provider-confirmed scope information where available. LinkedIn's API authorization remains the final enforcement.
3. **Server-side token storage:** for production or multiple users, move access tokens out of browser cookies into a managed database/KMS-backed encrypted server-side store. Put only a random opaque session ID in the cookie. Add retention, deletion, key rotation, and revocation handling.
4. **Cookie/session lifetime:** align cookie max-age with token expiry and define a deliberate reauthentication policy. Current cookie max-age is 30 days, while token expiry is separately enforced.
5. **CSRF and origin controls:** add an Origin/Host allowlist and CSRF protection for state-changing endpoints. Keep POST for disconnect and any future publishing actions.
6. **Operational controls:** add rate limiting, structured redacted audit logs, monitoring, explicit error handling, and automated tests for state mismatch, denied consent, expired/tampered cookies, token exchange failure, missing scopes, and LinkedIn API errors.
7. **Publishing:** do not advertise publishing as implemented until a server-side POST route, permission checks, request validation, user confirmation, idempotency strategy, and read-back verification exist.
8. **Deployment verification:** the Vercel project and domain exist, but the first deployment is still pending. The deployment API currently reports the team's free daily deployment quota has been exhausted; retry after the quota reset. Source code alone does not prove that the backend is live or that OAuth works end-to-end.

## 9. Current repository status

The code contains the separate backend, OAuth start/callback handlers, encrypted-cookie session helpers, status/disconnect endpoints, and organisation read/analytics routes. The separate Vercel project and backend domain are configured. The first deployment is blocked by Vercel's daily deployment API quota, and the LinkedIn client secret and Developer Portal redirect/scope setup remain outstanding. This is a functional integration scaffold, not a completed live OAuth connection.

## 10. Official references

- LinkedIn — Sign In with LinkedIn using OpenID Connect: https://learn.microsoft.com/en-us/linkedin/consumer/integrations/self-serve/sign-in-with-linkedin-v2
- LinkedIn — Authorization Code Flow (3-legged OAuth): https://learn.microsoft.com/en-us/linkedin/shared/authentication/authorization-code-flow
- LinkedIn — Posts API and permissions: https://learn.microsoft.com/en-us/linkedin/marketing/community-management/shares/posts-api
- LinkedIn — Community Management API migration and access: https://learn.microsoft.com/en-us/linkedin/marketing/community-management/community-management-api-migration-guide
- Next.js — Route Handlers: https://nextjs.org/docs/app/building-your-application/routing/route-handlers
- Node.js — Crypto: https://nodejs.org/api/crypto.html
