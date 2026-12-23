import { readSession, requiredEnv } from "../../../../lib/linkedin";
export const runtime="nodejs"; export const dynamic="force-dynamic";
export async function GET(request){const missing=requiredEnv();const session=readSession(request);return Response.json({configured:missing.length===0,missing,connected:Boolean(session),profile:session?.profile||null,expiresAt:session?.expiresAt||null,scopes:session?.scopes||[],organizationConfigured:Boolean(process.env.LINKEDIN_ORGANIZATION_URN),apiVersionConfigured:Boolean(process.env.LINKEDIN_API_VERSION)},{headers:{"Cache-Control":"no-store"}});}
