import CalendarWorkspace from "@/components/workspace/CalendarWorkspace";
import { getWorkspaceSession } from "@/lib/workspace-session";
export const dynamic = "force-dynamic";
export default async function CalendarPage() { const data = await getWorkspaceSession(); return <CalendarWorkspace {...data} />; }
