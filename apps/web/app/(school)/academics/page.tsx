import type { Metadata } from "next"

import { APP_NAME } from "@/core/lib/app-config"
import { AcademicsPage } from "@/features/academics/components/academics-page"

export const metadata: Metadata = {
	title: `Academics | ${APP_NAME}`,
	description: "Junior High subjects, Senior High strands, grading system, and school calendar.",
}

export default function Page() {
	return <AcademicsPage />
}
