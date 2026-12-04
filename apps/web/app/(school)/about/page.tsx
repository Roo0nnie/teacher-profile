import type { Metadata } from "next"

import { APP_NAME } from "@/core/lib/app-config"
import { AboutPage } from "@/features/about/components/about-page"

export const metadata: Metadata = {
	title: `About Us | ${APP_NAME}`,
	description:
		"History, mission, vision, officials, and facilities of Aurevia National High School.",
}

export default function Page() {
	return <AboutPage />
}
