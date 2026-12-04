import { BackToTop } from "@/core/components/back-to-top"
import { SiteFooter } from "@/core/components/site-footer"
import { SiteHeader } from "@/core/components/site-header"
import { NotFoundView } from "@/features/not-found/components/not-found-view"

export default function NotFound() {
	return (
		<div className="flex min-h-dvh flex-col bg-white">
			<SiteHeader />
			<main className="flex-1">
				<NotFoundView />
			</main>
			<SiteFooter />
			<BackToTop />
		</div>
	)
}
