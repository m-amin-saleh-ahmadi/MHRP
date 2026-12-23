# MHRP LinkedIn API backend

This is a separate Next.js application deployed from the same GitHub repository by Vercel with Root Directory set to backend. The public research website remains a static GitHub Pages build from the repository root.

## Vercel environment variables

Set these as Sensitive or Encrypted values in Vercel for Production (and Preview/Development if needed):

- LINKEDIN_CLIENT_ID — LinkedIn Developer app Client ID.
- LINKEDIN_CLIENT_SECRET — LinkedIn Developer app Client Secret. Never commit or paste this into GitHub.
- LINKEDIN_REDIRECT_URI — https://mhrp-beta.vercel.app/api/linkedin/callback (must exactly match the redirect URL registered in LinkedIn Developer Portal).
- LINKEDIN_SESSION_SECRET — a random secret of at least 32 characters; use a unique value.
- LINKEDIN_SCOPES — start with openid profile email w_member_social. Add r_organization_social and w_organization_social only after LinkedIn grants them to this application.
- LINKEDIN_ORGANIZATION_URN — urn:li:organization:YOUR_NUMERIC_ORGANIZATION_ID, only if the page is administered by the authorising member and access is approved.
- LINKEDIN_API_VERSION — a currently supported LinkedIn Marketing API version; keep it updated according to LinkedIn versioning and sunset notices.

## LinkedIn Developer Portal

Enable Sign In with LinkedIn using OpenID Connect and Share on LinkedIn. Add the exact redirect URI above. The default scopes support the signed-in member's basic profile/email and member-authorised sharing. Organisation reading/analytics require Community Management API approval and relevant organisation scopes. Do not request r_member_social; it is restricted and is not a general-purpose member-post history API.

Community Management API access currently requires an eligible registered legal organisation, verified business email/domain, a privacy policy, and verification by a super admin of the associated LinkedIn Page. Review current LinkedIn rules before applying.

## Security model

- OAuth authorization-code flow with a random one-time state value.
- Access token encrypted using AES-256-GCM and stored in an HttpOnly, Secure, SameSite=Lax cookie on the Vercel origin.
- Client Secret and session encryption key are server-only environment variables.
- No access tokens are exposed to browser JavaScript or logged.
- Disconnect clears the session cookie.
- API endpoints return only data permitted by the scopes actually granted.

This is a single-browser session store, not a multi-user database. For multi-user accounts or long-term analytics history, add a managed database and encrypted server-side token storage with explicit retention/deletion controls.
