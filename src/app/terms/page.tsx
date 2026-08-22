import type { Metadata } from "next";
import LegalPage from "@/components/layout/LegalPage";

export const metadata: Metadata = { title: "MeetPlan Terms of Service", description: "Terms governing use of the MeetPlan scheduling dashboard." };

export default function TermsPage() {
  return <LegalPage eyebrow="Terms" title="MeetPlan Terms of Service" intro="These terms describe the conditions that apply when you access or use MeetPlan." currentPath="/terms" sections={[
    { title: "About MeetPlan", content: <p>MeetPlan is a free scheduling dashboard and demonstration workspace. Features may be added, changed, suspended, or discontinued over time.</p> },
    { title: "Calendar use and responsibility", content: <><p>You remain responsible for your Google Calendar data and for every decision you make about your events. MeetPlan&apos;s Calendar integration is read-only and cannot create, edit, or delete events through the Google Calendar API.</p><p>Google services remain governed by Google&apos;s own terms and policies.</p></> },
    { title: "Local estimates and settings", content: <><p>Estimated Revenue is a local calculation based on calendar activity and the hourly rate you enter. It is not payment processing, a record of received income, or financial advice.</p><p>Availability and other settings stored locally in your browser are not synchronized to Google.</p></> },
    { title: "Acceptable use", content: <p>You may not misuse MeetPlan, attempt to gain unauthorized access to the service, other accounts, or connected systems, interfere with normal operation, or use the service for illegal activity.</p> },
    { title: "Service disclaimer", content: <p>MeetPlan is provided on an “as is” and “as available” basis, without warranties of any kind. To the fullest extent permitted by law, no guarantee is made that the service will be uninterrupted, error-free, secure, or suitable for a particular purpose.</p> },
  ]} />;
}
