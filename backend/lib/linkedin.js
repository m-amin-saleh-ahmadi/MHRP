import { createCipheriv, createDecipheriv, createHash, randomBytes } from "node:crypto";
const COOKIE = "mhrp_linkedin_session";
const STATE_COOKIE = "mhrp_linkedin_oauth_state";
function key() { const secret = process.env.LINKEDIN_SESSION_SECRET; if (!secret || secret.length < 32) throw new Error("LINKEDIN_SESSION_SECRET must be set to a random value of at least 32 characters."); return createHash("sha256").update(secret).digest(); }
export function seal(value) { const iv=randomBytes(12); const cipher=createCipheriv("aes-256-gcm",key(),iv); const encrypted=Buffer.concat([cipher.update(JSON.stringify(value),"utf8"),cipher.final()]); return [iv.toString("base64url"),cipher.getAuthTag().toString("base64url"),encrypted.toString("base64url")].join("."); }
export function unseal(value) { if(!value)return null; try { const [iv,tag,body]=value.split("."); const decipher=createDecipheriv("aes-256-gcm",key(),Buffer.from(iv,"base64url")); decipher.setAuthTag(Buffer.from(tag,"base64url")); const clear=Buffer.concat([decipher.update(Buffer.from(body,"base64url")),decipher.final()]); return JSON.parse(clear.toString("utf8")); } catch { return null; } }
export function readSession(request) { const session=unseal(request.cookies.get(COOKIE)?.value); if(!session||!session.accessToken||session.expiresAt<=Date.now())return null; return session; }
export function setSession(response,session) { response.cookies.set(COOKIE,seal(session),{httpOnly:true,secure:true,sameSite:"lax",path:"/",maxAge:60*60*24*30}); return response; }
export function clearSession(response) { response.cookies.set(COOKIE,"",{httpOnly:true,secure:true,sameSite:"lax",path:"/",maxAge:0}); return response; }
export function setState(response,state) { response.cookies.set(STATE_COOKIE,state,{httpOnly:true,secure:true,sameSite:"lax",path:"/",maxAge:600}); return response; }
export function consumeState(request) { return request.cookies.get(STATE_COOKIE)?.value; }
export function clearState(response) { response.cookies.set(STATE_COOKIE,"",{httpOnly:true,secure:true,sameSite:"lax",path:"/",maxAge:0}); return response; }
export function requiredEnv() { return ["LINKEDIN_CLIENT_ID","LINKEDIN_CLIENT_SECRET","LINKEDIN_REDIRECT_URI","LINKEDIN_SESSION_SECRET"].filter((name)=>!process.env[name]); }
export function configuredScopes() { return (process.env.LINKEDIN_SCOPES||"openid profile email w_member_social").trim().split(/\\s+/).filter(Boolean); }
export async function linkedinGet(path,accessToken) { const version=process.env.LINKEDIN_API_VERSION; if(!version)throw new Error("LINKEDIN_API_VERSION is not configured for versioned LinkedIn REST APIs."); const response=await fetch("https://api.linkedin.com"+path,{headers:{Authorization:"Bearer "+accessToken,"LinkedIn-Version":version,"X-Restli-Protocol-Version":"2.0.0"},cache:"no-store"}); const payload=await response.json().catch(()=>({})); if(!response.ok){const error=new Error(payload.message||"LinkedIn API request failed."); error.status=response.status; throw error;} return payload; }
export function apiError(error) { return Response.json({error:error?.message||"Unexpected server error."},{status:Number(error?.status)||500}); }
export { COOKIE, STATE_COOKIE };
