import AvailabilityWorkspace from "@/components/workspace/AvailabilityWorkspace";
import { getWorkspaceSession } from "@/lib/workspace-session";
export const dynamic = "force-dynamic";
export default async function AvailabilityPage() { const data = await getWorkspaceSession(); return <AvailabilityWorkspace {...data} />; }
