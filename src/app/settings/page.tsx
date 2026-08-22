import SettingsWorkspace from "@/components/workspace/SettingsWorkspace";
import { getWorkspaceSession } from "@/lib/workspace-session";
export const dynamic = "force-dynamic";
export default async function SettingsPage() { const data = await getWorkspaceSession(); return <SettingsWorkspace {...data} />; }
