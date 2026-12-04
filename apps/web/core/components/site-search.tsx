"use client"

import * as React from "react"
import Link from "next/link"

import { cn } from "@/core/lib/utils"
import { SEARCH_INDEX } from "@/features/site-shell/data/search-data"

type SiteSearchProps = {
	variant?: "desktop" | "overlay"
	open?: boolean
	onOpenChange?: (open: boolean) => void
	className?: string
}

export function SiteSearch({
	variant = "desktop",
	open = false,
	onOpenChange,
	className,
}: SiteSearchProps) {
	const [query, setQuery] = React.useState("")
	const [activeIndex, setActiveIndex] = React.useState(0)
	const inputRef = React.useRef<HTMLInputElement>(null)

	const results = React.useMemo(() => {
		const q = query.trim().toLowerCase()
		if (!q) return []
		return SEARCH_INDEX.filter(
			item =>
				item.title.toLowerCase().includes(q) ||
				item.description.toLowerCase().includes(q) ||
				item.category.toLowerCase().includes(q)
		).slice(0, 8)
	}, [query])

	React.useEffect(() => {
		if (open || variant === "desktop") {
			if (!open && variant === "overlay") return
			const id = window.setTimeout(() => {
				if (variant === "overlay" || document.activeElement === inputRef.current) {
					inputRef.current?.focus()
				}
			}, 50)
			return () => window.clearTimeout(id)
		}
	}, [open, variant])

	React.useEffect(() => {
		setActiveIndex(0)
	}, [query])

	const onKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
		if (event.key === "Escape") {
			onOpenChange?.(false)
			setQuery("")
			return
		}
		if (!results.length) return
		if (event.key === "ArrowDown") {
			event.preventDefault()
			setActiveIndex(i => (i + 1) % results.length)
		} else if (event.key === "ArrowUp") {
			event.preventDefault()
			setActiveIndex(i => (i - 1 + results.length) % results.length)
		}
	}

	const field = (
		<div className={cn("relative w-full", className)}>
			<label className="sr-only" htmlFor={`aurevia-search-${variant}`}>
				Search the school website
			</label>
			<input
				ref={inputRef}
				id={`aurevia-search-${variant}`}
				type="search"
				value={query}
				onChange={e => setQuery(e.target.value)}
				onKeyDown={onKeyDown}
				placeholder="Search..."
				autoComplete="off"
				className={cn(
					"text-navy-dark placeholder:text-navy/45 focus-visible:ring-gold h-11 w-full rounded-full border-0 bg-white pr-12 pl-4 text-base shadow-sm transition-[box-shadow,width] duration-[var(--duration-base)] outline-none focus-visible:ring-2"
				)}
			/>
			<span className="bg-navy absolute top-1/2 right-1.5 flex size-8 -translate-y-1/2 items-center justify-center rounded-full text-white">
				<svg viewBox="0 0 24 24" className="size-4" fill="none" aria-hidden>
					<circle cx="11" cy="11" r="6.5" stroke="currentColor" strokeWidth="1.8" />
					<path d="m16 16 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
				</svg>
			</span>
			{results.length > 0 ? (
				<ul
					role="listbox"
					className="animate-fade-scale border-border absolute top-[calc(100%+0.5rem)] left-0 z-50 max-h-80 w-full overflow-auto rounded-2xl border bg-white p-2 shadow-xl"
				>
					{results.map((item, index) => (
						<li key={item.id} role="option" aria-selected={index === activeIndex}>
							<Link
								href={item.href as "/"}
								onClick={() => {
									setQuery("")
									onOpenChange?.(false)
								}}
								className={cn(
									"block rounded-xl px-3 py-2.5 transition-colors",
									index === activeIndex ? "bg-gold/25 text-navy-dark" : "hover:bg-muted"
								)}
							>
								<p className="text-sm font-semibold">{item.title}</p>
								<p className="text-muted-foreground text-xs">
									{item.category} · {item.description}
								</p>
							</Link>
						</li>
					))}
				</ul>
			) : null}
			{query.trim() && results.length === 0 ? (
				<div className="border-border text-muted-foreground absolute top-[calc(100%+0.5rem)] left-0 z-50 w-full rounded-2xl border bg-white p-4 text-sm shadow-xl">
					No matches for “{query}”.
				</div>
			) : null}
		</div>
	)

	if (variant === "overlay") {
		if (!open) return null
		return (
			<div className="bg-navy/70 fixed inset-0 z-[70] p-4 pt-[max(1rem,env(safe-area-inset-top))] backdrop-blur-sm">
				<div className="mx-auto flex max-w-xl items-start gap-2">
					{field}
					<button
						type="button"
						aria-label="Close search"
						className="touch-target text-navy inline-flex items-center justify-center rounded-full bg-white"
						onClick={() => {
							onOpenChange?.(false)
							setQuery("")
						}}
					>
						<svg viewBox="0 0 24 24" className="size-5" fill="none" aria-hidden>
							<path
								d="M6 6l12 12M18 6 6 18"
								stroke="currentColor"
								strokeWidth="2"
								strokeLinecap="round"
							/>
						</svg>
					</button>
				</div>
			</div>
		)
	}

	return field
}
