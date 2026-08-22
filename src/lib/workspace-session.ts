import "server-only";
import { auth } from "@/auth";
import type { CalendarResult } from "@/types/calendar";

export async function getWorkspaceSession(): Promise<{ user?: { name?: string | null; email?: string | null }; calendar?: CalendarResult }> {
  const session = await auth();
  return {
    user: session?.user ? { name: session.user.name, email: session.user.email } : undefined,
    calendar: session?.calendar,
  };
}
