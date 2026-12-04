import type { Metadata } from "next"

import { APP_NAME } from "@/core/lib/app-config"
import { AnnouncementsPage } from "@/features/announcements/components/announcements-page"

export const metadata: Metadata = {
	title: `Announcements | ${APP_NAME}`,
	description: "Latest school announcements and advisories for SY 2026–2027.",
}

export default function Page() {
	return <AnnouncementsPage />
}
