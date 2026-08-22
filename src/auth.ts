import NextAuth from "next-auth";
import Google from "next-auth/providers/google";
import { fetchUpcomingCalendarEvents } from "@/lib/google-calendar";
interface RefreshedGoogleToken { access_token: string; expires_in: number; refresh_token?: string; }
async function refreshGoogleAccessToken(refreshToken: string): Promise<RefreshedGoogleToken | null> {
 const clientId=process.env.AUTH_GOOGLE_ID; const clientSecret=process.env.AUTH_GOOGLE_SECRET;
 if(!clientId||!clientSecret) return null;
 try {
  const response=await fetch("https://oauth2.googleapis.com/token",{method:"POST",headers:{"Content-Type":"application/x-www-form-urlencoded"},body:new URLSearchParams({client_id:clientId,client_secret:clientSecret,grant_type:"refresh_token",refresh_token:refreshToken}),cache:"no-store"});
  if(!response.ok) return null;
  return await response.json() as RefreshedGoogleToken;
 } catch { return null; }
}
export const { handlers, auth, signIn, signOut } = NextAuth({
 session:{strategy:"jwt"},
 pages:{error:"/"},
 providers:[Google({authorization:{params:{scope:"openid email profile https://www.googleapis.com/auth/calendar.events.readonly",access_type:"offline",prompt:"consent",response_type:"code"}}})],
 callbacks:{
  async jwt({token,account}) {
   if(account){token.accessToken=account.access_token;token.accessTokenExpiresAt=account.expires_at;token.refreshToken=account.refresh_token;token.error=undefined;return token;}
   const accessTokenExpiresAt=typeof token.accessTokenExpiresAt==="number"?token.accessTokenExpiresAt:0;
   const refreshToken=typeof token.refreshToken==="string"?token.refreshToken:undefined;
   if(token.accessToken&&Date.now()<accessTokenExpiresAt*1000-60_000)return token;
   if(!refreshToken)return {...token,error:"RefreshTokenError"};
   // Google may omit a refresh token after rotation, so the original must be retained.
   const refreshed=await refreshGoogleAccessToken(refreshToken);
   if(!refreshed)return {...token,error:"RefreshTokenError"};
   return {...token,accessToken:refreshed.access_token,accessTokenExpiresAt:Math.floor(Date.now()/1000+refreshed.expires_in),refreshToken:refreshed.refresh_token??refreshToken,error:undefined};
  },
  async session({session,token}) {
   session.error=token.error==="RefreshTokenError"?"RefreshTokenError":undefined;
   const accessToken=typeof token.accessToken==="string"?token.accessToken:undefined;
   session.calendar=session.error||!accessToken?{status:"reconnect_required",events:[],message:"Reconnect Google Calendar to continue syncing events."}:await fetchUpcomingCalendarEvents(accessToken);
   return session;
  }
 }
});
