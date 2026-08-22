import MeetingsWorkspace from "@/components/workspace/MeetingsWorkspace";
import { getWorkspaceSession } from "@/lib/workspace-session";
export const dynamic = "force-dynamic";
export default async function MeetingsPage() { const data = await getWorkspaceSession(); return <MeetingsWorkspace {...data} />; }
