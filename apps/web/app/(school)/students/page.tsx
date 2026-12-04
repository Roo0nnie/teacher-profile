import type { Metadata } from "next"

import { APP_NAME } from "@/core/lib/app-config"
import { StudentsPage } from "@/features/students/components/students-page"

export const metadata: Metadata = {
	title: `Students | ${APP_NAME}`,
	description: "Student life, clubs, SSG officers, honor roll, and enrollment steps.",
}

export default function Page() {
	return <StudentsPage />
}
