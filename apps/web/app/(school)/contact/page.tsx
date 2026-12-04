import type { Metadata } from "next"

import { APP_NAME } from "@/core/lib/app-config"
import { ContactPage } from "@/features/contact/components/contact-page"

export const metadata: Metadata = {
	title: `Contact Us | ${APP_NAME}`,
	description:
		"Contact information, office hours, and inquiry form for Aurevia National High School.",
}

export default function Page() {
	return <ContactPage />
}
