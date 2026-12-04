"use client"

import Link from "next/link"

import { cn } from "@/core/lib/utils"
import { Reveal } from "@/core/ui/reveal"
import { SHORTCUTS, type ShortcutItem } from "@/features/site-shell/data/nav-data"

function ShortcutIcon({ name }: { name: ShortcutItem["icon"] }) {
	const common = "size-[55%] stroke-current"
	switch (name) {
		case "book":
			return (
				<svg viewBox="0 0 24 24" className={common} fill="none" aria-hidden>
					<path
						d="M4 5.5C7 4 9.5 4 12 5.5 14.5 4 17 4 20 5.5V19c-3-1.2-5.5-1.2-8 0-2.5-1.2-5-1.2-8 0V5.5Z"
						strokeWidth="1.8"
						strokeLinejoin="round"
					/>
					<path d="M12 5.5V19" strokeWidth="1.8" />
				</svg>
			)
		case "grad":
			return (
				<svg viewBox="0 0 24 24" className={common} fill="none" aria-hidden>
					<path d="m3 10 9-5 9 5-9 5-9-5Z" strokeWidth="1.8" strokeLinejoin="round" />
					<path d="M7 12.5v4.2c0 1.3 2.2 2.8 5 2.8s5-1.5 5-2.8v-4.2" strokeWidth="1.8" />
					<path d="M21 10v5" strokeWidth="1.8" strokeLinecap="round" />
				</svg>
			)
		case "people":
			return (
				<svg viewBox="0 0 24 24" className={common} fill="none" aria-hidden>
					<circle cx="9" cy="8" r="2.5" strokeWidth="1.8" />
					<circle cx="16" cy="9" r="2" strokeWidth="1.8" />
					<path
						d="M4.5 18c.6-2.4 2.4-3.8 4.5-3.8s3.9 1.4 4.5 3.8"
						strokeWidth="1.8"
						strokeLinecap="round"
					/>
					<path
						d="M13.5 18c.4-1.6 1.5-2.7 3-2.7 1.4 0 2.4 1 2.8 2.4"
						strokeWidth="1.8"
						strokeLinecap="round"
					/>
				</svg>
			)
		case "megaphone":
			return (
				<svg viewBox="0 0 24 24" className={common} fill="none" aria-hidden>
					<path
						d="M4 10.5v3c0 .8.7 1.5 1.5 1.5H8l5 3.5V6L8 9.5H5.5C4.7 9.5 4 10.2 4 11v-.5Z"
						strokeWidth="1.8"
						strokeLinejoin="round"
					/>
					<path d="M19 9.5a4 4 0 0 1 0 5" strokeWidth="1.8" strokeLinecap="round" />
					<path d="M8 15.5v2.2c0 .7.4 1.3 1 1.5" strokeWidth="1.8" strokeLinecap="round" />
				</svg>
			)
		case "calendar":
			return (
				<svg viewBox="0 0 24 24" className={common} fill="none" aria-hidden>
					<rect x="4" y="5" width="16" height="15" rx="2" strokeWidth="1.8" />
					<path d="M8 3.5V7M16 3.5V7M4 10h16" strokeWidth="1.8" strokeLinecap="round" />
				</svg>
			)
		case "mail":
			return (
				<svg viewBox="0 0 24 24" className={common} fill="none" aria-hidden>
					<rect x="3.5" y="6" width="17" height="12" rx="2" strokeWidth="1.8" />
					<path d="m4.5 8 7.5 5 7.5-5" strokeWidth="1.8" strokeLinejoin="round" />
				</svg>
			)
	}
}

function ShortcutCard({ item, index }: { item: ShortcutItem; index: number }) {
	return (
		<Reveal delayMs={index * 80}>
			<Link
				href={item.href}
				className={cn(
					"press-scale group flex flex-col items-center gap-2 text-center outline-none",
					"hover-fine:[&]:hover:-translate-y-1"
				)}
			>
				<span
					className={cn(
						"border-navy text-navy flex size-[clamp(3.25rem,8vw,4.75rem)] items-center justify-center rounded-full border-[3px] bg-white shadow-md transition-[transform,box-shadow,color,border-color] duration-[var(--duration-base)]",
						"group-hover:border-gold group-focus-visible:border-gold",
						"hover-fine:group-hover:shadow-[0_0_0_4px_rgb(245_183_0_/_35%)]"
					)}
				>
					<span className="hover-fine:group-hover:scale-110 hover-fine:group-hover:rotate-6 flex size-full items-center justify-center transition-transform duration-[var(--duration-base)]">
						<ShortcutIcon name={item.icon} />
					</span>
				</span>
				<span
					className={cn(
						"bg-navy inline-flex min-h-8 max-w-[6.5rem] items-center justify-center rounded-full px-3 py-1 text-[0.7rem] leading-tight font-semibold text-white transition-colors duration-[var(--duration-base)] sm:max-w-none sm:px-3.5 sm:text-xs",
						"group-hover:bg-gold group-hover:text-navy-dark group-focus-visible:bg-gold group-focus-visible:text-navy-dark"
					)}
				>
					{item.label}
				</span>
			</Link>
		</Reveal>
	)
}

export function SiteShortcuts({ className }: { className?: string }) {
	return (
		<nav
			aria-label="Quick links"
			className={cn(
				"grid grid-cols-3 gap-x-3 gap-y-5 sm:gap-x-5 md:grid-cols-3 lg:grid-cols-6 lg:gap-6",
				className
			)}
		>
			{SHORTCUTS.map((item, index) => (
				<ShortcutCard key={item.label} item={item} index={index} />
			))}
		</nav>
	)
}
