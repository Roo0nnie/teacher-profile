import type { ReactNode } from "react"

import { BackToTop } from "@/core/components/back-to-top"
import { ScrollProgress } from "@/core/components/scroll-progress"
import { SiteFooter } from "@/core/components/site-footer"
import { SiteHeader } from "@/core/components/site-header"

export default function SchoolLayout({ children }: { children: ReactNode }) {
	return (
		<div className="flex min-h-dvh flex-col bg-white">
			<ScrollProgress />
			<SiteHeader />
			<main className="flex-1">{children}</main>
			<SiteFooter />
			<BackToTop />
		</div>
	)
}
