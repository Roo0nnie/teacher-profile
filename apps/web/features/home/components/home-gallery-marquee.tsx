"use client"

import * as React from "react"
import Image from "next/image"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/core/components/ui/dialog"
import { cn } from "@/core/lib/utils"
import { Reveal } from "@/core/ui/reveal"
import { GALLERY_STRIP } from "@/features/home/data/home-data"

export function HomeGalleryMarquee() {
	const [open, setOpen] = React.useState(false)
	const [active, setActive] = React.useState(0)
	const [paused, setPaused] = React.useState(false)
	const items = [...GALLERY_STRIP, ...GALLERY_STRIP]

	const show = (index: number) => {
		setActive(index % GALLERY_STRIP.length)
		setOpen(true)
	}

	return (
		<section className="section-pad overflow-hidden">
			<div className="container-aurevia mb-8">
				<Reveal>
					<h2 className="text-section text-navy font-bold">Campus Gallery</h2>
					<p className="text-muted-foreground mt-2 max-w-2xl">
						Glimpses of learning, leadership, and life around Aurevia NHS.
					</p>
				</Reveal>
			</div>
			<div
				className="relative"
				onMouseEnter={() => setPaused(true)}
				onMouseLeave={() => setPaused(false)}
				onTouchStart={() => setPaused(true)}
				onTouchEnd={() => setPaused(false)}
			>
				<div
					className={cn("flex w-max gap-4 px-4", !paused && "animate-marquee")}
					style={{ animationPlayState: paused ? "paused" : "running" }}
				>
					{items.map((item, index) => (
						<button
							key={`${item.id}-${index}`}
							type="button"
							className="group focus-visible:ring-gold relative h-40 w-60 shrink-0 overflow-hidden rounded-2xl focus-visible:ring-2 sm:h-48 sm:w-72"
							onClick={() => show(index)}
						>
							<Image
								src={item.src}
								alt={item.alt}
								fill
								sizes="288px"
								className="object-cover transition-transform duration-[var(--duration-slow)] group-hover:scale-110"
							/>
						</button>
					))}
				</div>
			</div>

			<Dialog open={open} onOpenChange={setOpen}>
				<DialogContent className="border-navy/10 max-w-3xl bg-white p-0 sm:max-w-3xl">
					<DialogHeader className="p-4 pb-0">
						<DialogTitle className="text-navy">Campus photo</DialogTitle>
					</DialogHeader>
					<div className="relative aspect-video w-full">
						<Image
							src={GALLERY_STRIP[active]!.src}
							alt={GALLERY_STRIP[active]!.alt}
							fill
							sizes="(max-width: 768px) 100vw, 768px"
							className="object-cover"
						/>
					</div>
					<div className="flex justify-between gap-3 p-4">
						<button
							type="button"
							className="touch-target bg-navy rounded-full px-4 text-white"
							onClick={() => setActive(a => (a - 1 + GALLERY_STRIP.length) % GALLERY_STRIP.length)}
						>
							Previous
						</button>
						<button
							type="button"
							className="touch-target bg-gold text-navy-dark rounded-full px-4"
							onClick={() => setActive(a => (a + 1) % GALLERY_STRIP.length)}
						>
							Next
						</button>
					</div>
				</DialogContent>
			</Dialog>
		</section>
	)
}
