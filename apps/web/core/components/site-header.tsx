"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"

import { SiteSearch } from "@/core/components/site-search"
import {
	Sheet,
	SheetContent,
	SheetHeader,
	SheetTitle,
	SheetTrigger,
} from "@/core/components/ui/sheet"
import { APP_NAME, SCHOOL_EMAIL, SCHOOL_PHONE } from "@/core/lib/app-config"
import { cn } from "@/core/lib/utils"
import { AureviaLogo } from "@/core/ui/aurevia-logo"
import { PRIMARY_NAV } from "@/features/site-shell/data/nav-data"

function HomeIcon({ className }: { className?: string }) {
	return (
		<svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
			<path
				d="M4 10.5 12 4l8 6.5V20a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1v-9.5Z"
				stroke="currentColor"
				strokeWidth="1.8"
				strokeLinejoin="round"
			/>
		</svg>
	)
}

function MenuIcon({ open }: { open: boolean }) {
	return (
		<span className="relative block size-5" aria-hidden>
			<span
				className={cn(
					"absolute top-1 left-0 h-0.5 w-5 bg-current transition-transform duration-[var(--duration-base)]",
					open && "top-2.5 rotate-45"
				)}
			/>
			<span
				className={cn(
					"absolute top-2.5 left-0 h-0.5 w-5 bg-current transition-opacity duration-[var(--duration-base)]",
					open && "opacity-0"
				)}
			/>
			<span
				className={cn(
					"absolute top-4 left-0 h-0.5 w-5 bg-current transition-transform duration-[var(--duration-base)]",
					open && "top-2.5 -rotate-45"
				)}
			/>
		</span>
	)
}

function SearchGlyph({ className }: { className?: string }) {
	return (
		<svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden>
			<circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
			<path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
		</svg>
	)
}

export function SiteHeader() {
	const pathname = usePathname()
	const [scrolled, setScrolled] = React.useState(false)
	const [sheetOpen, setSheetOpen] = React.useState(false)
	const [searchOpen, setSearchOpen] = React.useState(false)

	React.useEffect(() => {
		const onScroll = () => setScrolled(window.scrollY > 12)
		onScroll()
		window.addEventListener("scroll", onScroll, { passive: true })
		return () => window.removeEventListener("scroll", onScroll)
	}, [])

	const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href))

	return (
		<>
			<header
				className={cn(
					"animate-header-enter bg-navy sticky top-0 z-50 border-b border-white/10 text-white transition-[padding,box-shadow] duration-[var(--duration-base)]",
					scrolled ? "shadow-navy-dark/30 py-1.5 shadow-lg" : "py-2.5"
				)}
			>
				<div className="container-aurevia flex items-center gap-3 lg:gap-5">
					<Link href="/" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
						<AureviaLogo size={scrolled ? 40 : 48} withShine decorative />
						<span className="hidden h-9 w-px bg-white/50 sm:block" aria-hidden />
						<span className="min-w-0">
							<span className="block truncate text-sm font-bold tracking-[0.08em] sm:text-base">
								AUREVIA
							</span>
							<span className="block truncate text-[0.65rem] tracking-[0.12em] text-white/85 uppercase sm:text-xs">
								<span className="sm:hidden">NHS</span>
								<span className="hidden sm:inline">National High School</span>
							</span>
						</span>
					</Link>

					<nav aria-label="Primary" className="mx-auto hidden items-center lg:flex">
						<ul className="flex items-center gap-1 text-sm font-medium xl:text-[0.95rem]">
							{PRIMARY_NAV.map((item, index) => {
								const active = isActive(item.href)
								return (
									<li key={item.href} className="flex items-center">
										{index > 0 ? <span className="mx-1 h-4 w-px bg-white/35" aria-hidden /> : null}
										<Link
											href={item.href}
											className={cn(
												"relative inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 py-2 transition-colors",
												active
													? "bg-gold text-navy-dark font-semibold"
													: "hover-fine:after:absolute hover-fine:after:right-3 hover-fine:after:bottom-1.5 hover-fine:after:left-3 hover-fine:after:h-0.5 hover-fine:after:origin-left hover-fine:after:scale-x-0 hover-fine:after:bg-gold hover-fine:after:transition-transform hover-fine:after:duration-[var(--duration-base)] hover-fine:hover:after:scale-x-100 text-white"
											)}
											aria-current={active ? "page" : undefined}
										>
											{item.href === "/" ? <HomeIcon className="size-4" /> : null}
											{item.label}
										</Link>
									</li>
								)
							})}
						</ul>
					</nav>

					<div className="ml-auto flex items-center gap-2">
						<div className="hidden md:block">
							<SiteSearch variant="desktop" className="w-48 lg:w-56 xl:w-64" />
						</div>
						<button
							type="button"
							className="touch-target inline-flex items-center justify-center rounded-full bg-white/10 text-white md:hidden"
							aria-label="Open search"
							onClick={() => setSearchOpen(true)}
						>
							<SearchGlyph className="size-5" />
						</button>

						<Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
							<SheetTrigger
								className="touch-target inline-flex items-center justify-center rounded-lg text-white hover:bg-white/10 lg:hidden"
								aria-label={sheetOpen ? "Close menu" : "Open menu"}
							>
								<MenuIcon open={sheetOpen} />
							</SheetTrigger>
							<SheetContent
								side="right"
								className="border-navy bg-navy w-[min(100%,22rem)] text-white"
							>
								<SheetHeader>
									<SheetTitle className="text-left text-white">{APP_NAME}</SheetTitle>
								</SheetHeader>
								<nav aria-label="Mobile" className="mt-4 flex flex-col gap-2 px-2">
									{PRIMARY_NAV.map((item, index) => {
										const active = isActive(item.href)
										return (
											<Link
												key={item.href}
												href={item.href}
												onClick={() => setSheetOpen(false)}
												style={{ transitionDelay: `${index * 40}ms` }}
												className={cn(
													"animate-rise-fade touch-target inline-flex items-center gap-2 rounded-full px-4 py-3 text-base font-medium",
													active ? "bg-gold text-navy-dark" : "bg-white/5 hover:bg-white/10"
												)}
											>
												{item.href === "/" ? <HomeIcon className="size-4" /> : null}
												{item.label}
											</Link>
										)
									})}
								</nav>
								<div className="mt-8 space-y-2 border-t border-white/15 px-4 pt-6 text-sm text-white/80">
									<p className="text-gold font-semibold">Quick contact</p>
									<p>{SCHOOL_PHONE}</p>
									<p>{SCHOOL_EMAIL}</p>
								</div>
							</SheetContent>
						</Sheet>
					</div>
				</div>
			</header>
			<SiteSearch variant="overlay" open={searchOpen} onOpenChange={setSearchOpen} />
		</>
	)
}
