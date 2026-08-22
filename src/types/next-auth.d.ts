import type { DefaultSession } from "next-auth";
import "next-auth/jwt";
import type { CalendarResult } from "@/types/calendar";
declare module "next-auth" { interface Session { user: DefaultSession["user"]; error?: "RefreshTokenError"; calendar?: CalendarResult; } }
declare module "next-auth/jwt" { interface JWT { accessToken?: string; accessTokenExpiresAt?: number; refreshToken?: string; error?: "RefreshTokenError"; } }
