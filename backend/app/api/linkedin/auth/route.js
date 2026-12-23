import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { requiredEnv, configuredScopes, setState } from "../../../../lib/linkedin";
export const runtime="nodejs"; export const dynamic="force-dynamic";
export async function GET(){ const missing=requiredEnv(); if(missing.length)return NextResponse.json({error:"LinkedIn integration is not configured.",missing},{status:503}); const state=randomBytes(32).toString("hex"); const url=new URL("https://www.linkedin.com/oauth/v2/authorization"); url.searchParams.set("response_type","code"); url.searchParams.set("client_id",process.env.LINKEDIN_CLIENT_ID); url.searchParams.set("redirect_uri",process.env.LINKEDIN_REDIRECT_URI); url.searchParams.set("state",state); url.searchParams.set("scope",configuredScopes().join(" ")); return setState(NextResponse.redirect(url),state); }
