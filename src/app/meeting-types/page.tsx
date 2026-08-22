import MeetingTypes from "@/components/dashboard/MeetingTypes";
import PageHeader from "@/components/workspace/PageHeader";
import WorkspaceFrame from "@/components/workspace/WorkspaceFrame";
import { getWorkspaceSession } from "@/lib/workspace-session";
export const dynamic = "force-dynamic";
export default async function MeetingTypesPage() { const { user, calendar } = await getWorkspaceSession(); return <WorkspaceFrame user={user} calendar={calendar}><PageHeader eyebrow="Booking templates" title="Meeting Types" description="Choose a template to prefill a new event on Google Calendar. MeetPlan never creates it through the API." /><MeetingTypes /></WorkspaceFrame>; }
