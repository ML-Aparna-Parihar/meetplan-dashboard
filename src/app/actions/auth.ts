"use server";

import { signIn, signOut } from "@/auth";

export async function connectGoogleCalendar() {
  await signIn("google", { redirectTo: "/" });
}

export async function disconnectGoogleCalendar() {
  await signOut({ redirectTo: "/" });
}
