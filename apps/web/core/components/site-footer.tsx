import Link from "next/link"

import { APP_NAME, SCHOOL_ADDRESS, SCHOOL_EMAIL, SCHOOL_PHONE } from "@/core/lib/app-config"
import { AureviaLogo } from "@/core/ui/aurevia-logo"
import { FOOTER_QUICK_LINKS } from "@/features/site-shell/data/nav-data"

function SocialIcon({ name }: { name: "facebook" | "x" | "youtube" }) {
	if (name === "facebook") {
		return (
			<svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
				<path d="M14 9h3V6h-3c-1.7 0-3 1.3-3 3v2H8v3h3v7h3v-7h3l1-3h-4V9c0-.6.4-1 1-1Z" />
			</svg>
		)
	}
	if (name === "x") {
		return (
			<svg viewBox="0 0 24 24" className="size-4.5 fill-current" aria-hidden>
				<path d="M4 4h4.2l4 5.6L16.8 4H20l-6.1 7.3L20.2 20h-4.2l-4.3-6-4.8 6H3l6.4-7.8L4 4Z" />
			</svg>
		)
	}
	return (
		<svg viewBox="0 0 24 24" className="size-5 fill-current" aria-hidden>
			<path d="M22 8.2a3 3 0 0 0-2.1-2.1C18.2 5.7 12 5.7 12 5.7s-6.2 0-7.9.4A3 3 0 0 0 2 8.2 31 31 0 0 0 1.6 12a31 31 0 0 0 .4 3.8 3 3 0 0 0 2.1 2.1c1.7.4 7.9.4 7.9.4s6.2 0 7.9-.4a3 3 0 0 0 2.1-2.1A31 31 0 0 0 22.4 12a31 31 0 0 0-.4-3.8ZM10 15.2V8.8l5.2 3.2L10 15.2Z" />
		</svg>
	)
}

export function SiteFooter() {
	return (
		<footer className="bg-navy text-white">
			<div className="container-aurevia grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
				<div className="space-y-4">
					<div className="flex items-center gap-3">
						<AureviaLogo size={56} decorative />
						<div>
							<p className="font-serif text-xl font-bold tracking-wide">AUREVIA</p>
							<p className="text-sky text-xs tracking-[0.14em] uppercase">National High School</p>
						</div>
					</div>
					<p className="max-w-xs text-sm text-white/80">
						A DepEd-recognized public secondary school nurturing excellence in learning and life for
						every Aurevian.
					</p>
				</div>

				<div>
					<h2 className="text-gold mb-4 font-serif text-lg">Quick Links</h2>
					<ul className="space-y-2">
						{FOOTER_QUICK_LINKS.map(link => (
							<li key={link.href}>
								<Link
									href={link.href}
									className="touch-target hover:text-gold inline-flex items-center text-sm text-white/85 transition-colors"
								>
									{link.label}
								</Link>
							</li>
						))}
					</ul>
				</div>

				<div>
					<h2 className="text-gold mb-4 font-serif text-lg">Contact</h2>
					<ul className="space-y-3 text-sm text-white/85">
						<li>{SCHOOL_ADDRESS}</li>
						<li>
							<a href={`tel:${SCHOOL_PHONE.replace(/\D/g, "")}`} className="hover:text-gold">
								{SCHOOL_PHONE}
							</a>
						</li>
						<li>
							<a href={`mailto:${SCHOOL_EMAIL}`} className="hover:text-gold">
								{SCHOOL_EMAIL}
							</a>
						</li>
					</ul>
				</div>

				<div>
					<h2 className="text-gold mb-4 font-serif text-lg">Follow Us</h2>
					<div className="flex gap-3">
						{(
							[
								{ name: "facebook" as const, label: "Facebook" },
								{ name: "x" as const, label: "X" },
								{ name: "youtube" as const, label: "YouTube" },
							] as const
						).map(social => (
							<a
								key={social.label}
								href="#social"
								aria-label={social.label}
								className="touch-target hover:border-gold hover:bg-gold hover:text-navy-dark inline-flex items-center justify-center rounded-full border border-white/30 text-white transition-colors"
							>
								<SocialIcon name={social.name} />
							</a>
						))}
					</div>
				</div>
			</div>
			<div className="border-t border-white/15">
				<p className="container-aurevia py-4 text-center text-xs text-white/70 sm:text-sm">
					© 2026 {APP_NAME}. All rights reserved.
				</p>
			</div>
		</footer>
	)
}
