"use client"

import * as React from "react"
import Image from "next/image"

import { Badge } from "@/core/components/ui/badge"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/core/components/ui/dialog"
import { cn } from "@/core/lib/utils"
import {
	ANNOUNCEMENT_CATEGORIES,
	ANNOUNCEMENTS,
	type Announcement,
	type AnnouncementCategory,
} from "@/features/announcements/data/announcements-data"

function formatDate(iso: string) {
	return new Intl.DateTimeFormat("en-PH", {
		month: "long",
		day: "numeric",
		year: "numeric",
	}).format(new Date(iso))
}

export function AnnouncementsPage() {
	const [category, setCategory] = React.useState<(typeof ANNOUNCEMENT_CATEGORIES)[number]>("All")
	const [selected, setSelected] = React.useState<Announcement | null>(null)

	const filtered = ANNOUNCEMENTS.filter(item =>
		category === "All" ? true : item.category === (category as AnnouncementCategory)
	).sort((a, b) => b.date.localeCompare(a.date))

	return (
		<div>
			<section className="bg-navy px-4 py-16 text-white">
				<div className="container-aurevia">
					<p className="text-gold text-sm font-semibold tracking-[0.18em] uppercase">
						Announcements
					</p>
					<h1 className="text-display mt-2 font-bold text-white">School Advisories</h1>
					<p className="mt-3 max-w-2xl text-white/80">
						Official updates for learners, parents, and partners for SY 2026–2027.
					</p>
				</div>
			</section>

			<section className="section-pad">
				<div className="container-aurevia">
					<div className="flex gap-2 overflow-x-auto pb-2">
						{ANNOUNCEMENT_CATEGORIES.map(item => (
							<button
								key={item}
								type="button"
								onClick={() => setCategory(item)}
								className={cn(
									"touch-target shrink-0 rounded-full px-4 text-sm font-semibold transition-colors",
									category === item
										? "bg-gold text-navy-dark"
										: "bg-muted text-navy hover:bg-navy hover:text-white"
								)}
							>
								{item}
							</button>
						))}
					</div>

					<div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
						{filtered.map((item, index) => (
							<article
								key={`${category}-${item.id}`}
								className="animate-fade-scale hover-lift border-border overflow-hidden rounded-3xl border bg-white shadow-sm"
								style={{ animationDelay: `${index * 40}ms` }}
							>
								<div className="relative aspect-[16/10] overflow-hidden">
									<Image
										src={item.image}
										alt=""
										fill
										sizes="(max-width:768px) 100vw, 33vw"
										className="object-cover transition-transform duration-[var(--duration-slow)] hover:scale-105"
									/>
								</div>
								<div className="space-y-3 p-5">
									<div className="flex flex-wrap items-center gap-2">
										<Badge className="bg-navy hover:bg-navy text-white">{item.category}</Badge>
										<span className="text-muted-foreground text-xs">{formatDate(item.date)}</span>
									</div>
									<h2 className="text-navy font-serif text-xl">{item.title}</h2>
									<p className="text-muted-foreground text-sm">{item.excerpt}</p>
									<button
										type="button"
										className="text-brand-blue inline-flex min-h-11 items-center font-semibold"
										onClick={() => setSelected(item)}
									>
										Read more
									</button>
								</div>
							</article>
						))}
					</div>
					{filtered.length === 0 ? (
						<p className="text-muted-foreground mt-8">No announcements in this category.</p>
					) : null}
				</div>
			</section>

			<Dialog open={!!selected} onOpenChange={open => !open && setSelected(null)}>
				<DialogContent className="border-navy/10 max-h-[90dvh] overflow-y-auto sm:max-w-xl">
					{selected ? (
						<>
							<DialogHeader>
								<DialogTitle className="text-navy font-serif text-2xl">
									{selected.title}
								</DialogTitle>
							</DialogHeader>
							<p className="text-muted-foreground text-sm">
								{selected.category} · {formatDate(selected.date)}
							</p>
							<div className="relative aspect-video overflow-hidden rounded-2xl">
								<Image src={selected.image} alt="" fill sizes="512px" className="object-cover" />
							</div>
							<p className="text-muted-foreground leading-relaxed">{selected.body}</p>
						</>
					) : null}
				</DialogContent>
			</Dialog>
		</div>
	)
}
