import Link from "next/link"

import { AureviaLogo } from "@/core/ui/aurevia-logo"

export function NotFoundView() {
	return (
		<section className="flex min-h-[70svh] flex-col items-center justify-center px-4 py-16 text-center">
			<div className="animate-float-y mb-6">
				<AureviaLogo size={112} decorative />
			</div>
			<p className="text-brand-blue text-sm font-semibold tracking-[0.18em] uppercase">Error 404</p>
			<h1 className="text-display text-navy mt-2 font-serif font-bold">Page not found</h1>
			<p className="text-muted-foreground mt-3 max-w-md">
				The page you are looking for may have been moved, renamed, or is temporarily unavailable.
			</p>
			<Link
				href="/"
				className="shine-sweep press-scale bg-gold text-navy-dark mt-8 inline-flex min-h-12 items-center rounded-full px-8 font-bold"
			>
				Back to Home
			</Link>
		</section>
	)
}
