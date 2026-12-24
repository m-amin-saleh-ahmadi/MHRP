# MHRP LinkedIn API backend

This is a separate Next.js application deployed from the same GitHub repository by Vercel with Root Directory set to backend. The public research website remains a static GitHub Pages build from the repository root.

For the complete implementation walkthrough, component inventory, OAuth request flow, credential/token lifecycle, API route matrix, configuration checklist, and security audit, see [AUTHENTICATION.md](./AUTHENTICATION.md).

## Vercel environment variables

Set these as Sensitive or Encrypted values in Vercel for Production (and Preview/Development if needed):

- LINKEDIN_CLIENT_ID — LinkedIn Developer app Client ID.
- LINKEDIN_CLIENT_SECRET — LinkedIn Developer app Client Secret. Never commit or paste this into GitHub.
- LINKEDIN_REDIRECT_URI — https://<BACKEND_VERCEL_DOMAIN>/api/linkedin/callback (replace with the actual domain assigned to the separate backend project; it must exactly match the redirect URL registered in LinkedIn Developer Portal).
- LINKEDIN_SESSION_SECRET — a random secret of at least 32 characters; use a unique value.
- LINKEDIN_SCOPES — only scopes enabled for this application. Start with openid profile email; add w_member_social only if member publishing is intended and approved. Add r_organization_social and w_organization_social only after LinkedIn grants the Community Management API access required by the intended organisation features.
- LINKEDIN_ORGANIZATION_URN — urn:li:organization:YOUR_NUMERIC_ORGANIZATION_ID, only if the page is administered by the authorising member and access is approved.
- LINKEDIN_API_VERSION — a currently supported LinkedIn Marketing API version; keep it updated according to LinkedIn versioning and sunset notices.

## LinkedIn Developer Portal

Enable Sign In with LinkedIn using OpenID Connect. Add the exact backend callback URI above. Enable Share on LinkedIn only if the application needs member-authorised publishing. Organisation reading, publishing, and analytics require Community Management API approval and relevant organisation scopes. Do not request r_member_social; it is restricted and is not a general-purpose member-post history API.

Community Management API access is subject to LinkedIn's current eligibility, organisation verification, product approval, and Page-role requirements. Review current LinkedIn rules before applying.

## Security model currently implemented

- OAuth authorization-code flow with a random one-time state value held in an HttpOnly cookie.
- Access token encrypted using AES-256-GCM and stored in an HttpOnly, Secure, SameSite=Lax cookie on the Vercel origin.
- Client Secret and session encryption key are server-only environment variables.
- No access tokens are exposed to browser JavaScript or intentionally logged.
- Disconnect clears the local session cookie.
- API endpoints check session expiry and the locally configured permission list before requesting protected data.

Important: the current implementation stores an encrypted token-bearing session in a browser cookie; it is not server-side token storage. The configured scope list is not independent proof of scopes granted by LinkedIn. The callback also uses the OIDC UserInfo endpoint without validating the returned ID token. Review the security audit in AUTHENTICATION.md before production use.

This is a single-browser session store, not a multi-user database. For multi-user accounts or long-term analytics history, add a managed database and encrypted server-side token storage with explicit retention/deletion controls.

## Deployment separation

- Root project: static public MHRP site for GitHub Pages; existing Vercel project name: mhrp.
- Backend project: separate Vercel project name: mhrp-linkedin-api; Root Directory: backend.
- Backend domain: pending first successful deployment/domain assignment.
- Callback format: https://<BACKEND_VERCEL_DOMAIN>/api/linkedin/callback.

The previous mhrp-beta.vercel.app host belongs to the public MHRP site and must not be assumed to be the backend callback host. A successful static GitHub Pages build does not deploy or execute the backend. Verify the backend deployment and environment independently.
