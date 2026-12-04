import type { Metadata } from "next"

import { APP_NAME } from "@/core/lib/app-config"
import { EventsPage } from "@/features/events/components/events-page"

export const metadata: Metadata = {
	title: `Events | ${APP_NAME}`,
	description: "Campus events calendar and monthly activities for Aurevia National High School.",
}

export default function Page() {
	return <EventsPage />
}
