import type { Metadata } from "next"

import { APP_DESCRIPTION, APP_NAME, SCHOOL_TAGLINE } from "@/core/lib/app-config"
import { HomePage } from "@/features/home/components/home-page"

export const metadata: Metadata = {
	title: `${APP_NAME} | Home`,
	description: `${SCHOOL_TAGLINE}. ${APP_DESCRIPTION}`,
}

export default function Page() {
	return <HomePage />
}
