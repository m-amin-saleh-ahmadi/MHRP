import { NextResponse } from "next/server";
import { consumeState, clearState, requiredEnv, setSession } from "../../../../lib/linkedin";
export const runtime="nodejs";
export const dynamic="force-dynamic";
export async function GET(request) {
  const params = new URL(request.url).searchParams;
  const target = new URL("/linkedin/", request.url);
  const savedState = consumeState(request);
  const code = params.get("code");
  const redirectWithError = (reason) => {
    target.searchParams.set("oauth_error", reason);
    return clearState(NextResponse.redirect(target));
  };
  if (params.get("error")) return redirectWithError("consent_denied");
  if (!code || !params.get("state") || !savedState || params.get("state") !== savedState) return redirectWithError("invalid_state");
  if (requiredEnv().length) return redirectWithError("server_not_configured");
  try {
    const tokenResponse = await fetch("https://www.linkedin.com/oauth/v2/accessToken", {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({
        grant_type: "authorization_code",
        code,
        client_id: process.env.LINKEDIN_CLIENT_ID,
        client_secret: process.env.LINKEDIN_CLIENT_SECRET,
        redirect_uri: process.env.LINKEDIN_REDIRECT_URI
      })
    });
    const token = await tokenResponse.json();
    if (!tokenResponse.ok || !token.access_token) throw new Error("Token exchange failed");
    const profileResponse = await fetch("https://api.linkedin.com/v2/userinfo", {
      headers: { Authorization: "Bearer " + token.access_token },
      cache: "no-store"
    });
    const profile = await profileResponse.json();
    if (!profileResponse.ok) throw new Error("Profile request failed");
    const scopes = (process.env.LINKEDIN_SCOPES || "openid profile email w_member_social").trim().split(/\s+/);
    const session = {
      accessToken: token.access_token,
      expiresAt: Date.now() + Number(token.expires_in || 3600) * 1000,
      scopes,
      profile: { sub: profile.sub, name: profile.name, given_name: profile.given_name, family_name: profile.family_name, picture: profile.picture, email: profile.email }
    };
    const success = NextResponse.redirect(new URL("/linkedin/?connected=1", request.url));
    return clearState(setSession(success, session));
  } catch {
    return redirectWithError("token_exchange_failed");
  }
}
