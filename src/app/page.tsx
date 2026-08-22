import { auth } from "@/auth";
import DashboardShell from "@/components/dashboard/DashboardShell";
export const dynamic = "force-dynamic";
export default async function Home({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
 const session=await auth();
 const { error }=await searchParams;
 const calendar=session?.calendar||(error?{status:"permission_denied" as const,events:[],message:"Google Calendar access was not granted. You can reconnect when you are ready."}:undefined);
 const user=session?.user?{name:session.user.name,email:session.user.email}:undefined;
 return <DashboardShell user={user} calendar={calendar}/>;
}
