import PeopleWorkspace from "@/components/workspace/PeopleWorkspace";
import { getWorkspaceSession } from "@/lib/workspace-session";
export const dynamic = "force-dynamic";
export default async function TeamPage() { const data = await getWorkspaceSession(); return <PeopleWorkspace {...data} mode="team" />; }
