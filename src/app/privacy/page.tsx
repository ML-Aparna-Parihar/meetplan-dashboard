import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "MeetPlan Privacy Policy", description: "How MeetPlan handles Google Calendar and local preference data." };

export default function PrivacyPage() {
  return <LegalPage eyebrow="Privacy" title="MeetPlan Privacy Policy" intro="This policy explains what information MeetPlan accesses, how it is used, and the controls available to you." currentPath="/privacy" sections={[
    { title: "Google Calendar access", content: <><p>MeetPlan uses Google OAuth to connect to your Google account. It requests only read-only access to Google Calendar events.</p><p>Calendar events are fetched to display your schedules, meeting analytics, and collaborators. Because the integration is read-only, MeetPlan cannot create, edit, or delete Google Calendar events through the Google Calendar API.</p></> },
    { title: "How information is handled", content: <><p>OAuth tokens are handled only on the server through encrypted authentication sessions. They are not exposed to client components.</p><p>Calendar information is fetched when needed and is not stored in an application database, sold, or used for advertising.</p></> },
    { title: "Information stored on your device", content: <p>Your availability, hourly rate, and refresh preferences are stored locally in your browser. They remain on that browser and are not written to Google Calendar.</p> },
    { title: "Your choices and controls", content: <p>You may stop using the integration at any time by signing out of MeetPlan. You may also clear your browser storage to remove local preferences or <a href="https://myaccount.google.com/permissions" target="_blank" rel="noreferrer">revoke MeetPlan&apos;s access through your Google Account</a>.</p> },
    { title: "Google API Services User Data Policy", content: <p>MeetPlan&apos;s use and transfer of information received from Google APIs adheres to the <a href="https://developers.google.com/terms/api-services-user-data-policy" target="_blank" rel="noreferrer">Google API Services User Data Policy</a>, including the Limited Use requirements.</p> },
    { title: "Questions", content: <p>For privacy questions, open an issue on the public <a href="https://github.com/ML-Aparna-Parihar/meetplan-dashboard/issues" target="_blank" rel="noreferrer">MeetPlan GitHub repository Issues page</a>. Please do not include private calendar details, OAuth tokens, or other sensitive information in a public issue.</p> },
  ]} />;
}
