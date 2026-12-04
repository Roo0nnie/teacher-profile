"use client"

import * as React from "react"
import Image from "next/image"

import { SiteShortcuts } from "@/core/components/site-shortcuts"
import { useReducedMotion } from "@/core/hooks/use-reduced-motion"
import { SCHOOL_SLOGAN, SCHOOL_TAGLINE } from "@/core/lib/app-config"
import { cn } from "@/core/lib/utils"
import { AureviaMark } from "@/core/ui/aurevia-logo"
import { HERO_SLIDES } from "@/features/home/data/home-data"

export function HomeHero() {
	const reducedMotion = useReducedMotion()
	const [index, setIndex] = React.useState(0)
	const [paused, setPaused] = React.useState(false)
	const [drawn, setDrawn] = React.useState(false)
	const touchX = React.useRef<number | null>(null)

	const go = React.useCallback((next: number) => {
		setIndex(() => (next + HERO_SLIDES.length) % HERO_SLIDES.length)
	}, [])

	React.useEffect(() => {
		const id = window.setTimeout(() => setDrawn(true), 700)
		return () => window.clearTimeout(id)
	}, [])

	React.useEffect(() => {
		if (paused || reducedMotion) return
		const id = window.setInterval(() => go(index + 1), 6000)
		return () => window.clearInterval(id)
	}, [go, index, paused, reducedMotion])

	React.useEffect(() => {
		const onVisibility = () => setPaused(document.hidden)
		document.addEventListener("visibilitychange", onVisibility)
		return () => document.removeEventListener("visibilitychange", onVisibility)
	}, [])

	const slide = HERO_SLIDES[index]!

	return (
		<section
			className="bg-sky/30 relative isolate overflow-hidden"
			onMouseEnter={() => setPaused(true)}
			onMouseLeave={() => setPaused(false)}
			onFocusCapture={() => setPaused(true)}
			onBlurCapture={e => {
				if (!e.currentTarget.contains(e.relatedTarget as Node)) setPaused(false)
			}}
			onTouchStart={e => {
				touchX.current = e.touches[0]?.clientX ?? null
				setPaused(true)
			}}
			onTouchEnd={e => {
				const start = touchX.current
				const end = e.changedTouches[0]?.clientX
				touchX.current = null
				setPaused(false)
				if (start === null || end === undefined) return
				const delta = end - start
				if (Math.abs(delta) < 40) return
				go(delta < 0 ? index + 1 : index - 1)
			}}
		>
			<div className="container-aurevia relative grid min-h-[min(92svh,56rem)] items-center gap-8 pt-8 pb-40 md:pb-44 lg:grid-cols-2 lg:gap-10 lg:pt-12 lg:pb-48 landscape:min-h-[min(100svh,40rem)] landscape:pb-36">
				<div className="z-10 order-2 max-w-xl lg:order-1">
					<div className="mx-auto flex flex-col items-center text-center lg:mx-0 lg:items-start lg:text-left">
						<AureviaMark className="animate-rise-fade text-navy mb-3 size-16 sm:size-20" />
						<p
							className="animate-rise-fade text-brand-blue text-xs font-semibold tracking-[0.2em] uppercase"
							style={{ animationDelay: "80ms" }}
						>
							{slide.eyebrow}
						</p>
						<h1
							className="animate-rise-fade text-hero text-navy font-serif leading-none font-bold"
							style={{ animationDelay: "140ms" }}
						>
							{slide.title}
						</h1>
						<p
							className="animate-rise-fade text-hero-sub text-navy font-serif font-semibold tracking-wide"
							style={{ animationDelay: "220ms" }}
						>
							{slide.subtitle}
						</p>
						<p
							className="animate-rise-fade font-script text-navy-dark mt-3 text-[clamp(1.35rem,1rem+1.5vw,2rem)]"
							style={{ animationDelay: "300ms" }}
						>
							{SCHOOL_TAGLINE}
						</p>
						<svg
							viewBox="0 0 320 24"
							className="mt-1 w-[min(100%,20rem)] overflow-visible"
							aria-hidden
						>
							<path
								d="M4 14 C 60 4, 120 22, 180 10 S 280 4, 316 14"
								fill="none"
								stroke="#F5B700"
								strokeWidth="4"
								strokeLinecap="round"
								className={cn("swoosh-draw", drawn && "is-drawn")}
							/>
						</svg>
						<p
							className="animate-rise-fade font-script text-navy mt-8 text-xl md:text-2xl lg:text-white"
							style={{ animationDelay: "420ms" }}
						>
							{SCHOOL_SLOGAN}
						</p>
					</div>
				</div>

				<div className="relative order-1 aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-xl lg:order-2 lg:aspect-auto lg:h-[min(70svh,36rem)] lg:rounded-[2rem]">
					{HERO_SLIDES.map((item, i) => (
						<div
							key={item.id}
							className={cn(
								"absolute inset-0 transition-[opacity,transform] duration-[var(--duration-slow)]",
								i === index ? "scale-100 opacity-100" : "scale-105 opacity-0"
							)}
							aria-hidden={i !== index}
						>
							<Image
								src={item.image}
								alt={item.alt}
								fill
								priority={i === 0}
								sizes="(max-width: 1024px) 100vw, 50vw"
								className={cn(
									"object-cover object-center",
									!reducedMotion && i === index && "animate-ken-burns"
								)}
							/>
							<div className="from-navy/35 to-sky/20 absolute inset-0 bg-linear-to-t via-transparent lg:bg-linear-to-l lg:from-transparent lg:via-transparent lg:to-white/10" />
						</div>
					))}

					<div className="absolute inset-x-0 bottom-4 z-10 flex items-center justify-center gap-3">
						<button
							type="button"
							aria-label="Previous slide"
							className="touch-target text-navy hidden items-center justify-center rounded-full bg-white/90 shadow sm:inline-flex"
							onClick={() => go(index - 1)}
						>
							‹
						</button>
						<div className="bg-navy/50 flex items-center gap-2 rounded-full px-3 py-2 backdrop-blur-sm">
							{HERO_SLIDES.map((item, i) => (
								<button
									key={item.id}
									type="button"
									aria-label={`Go to slide ${i + 1}`}
									aria-current={i === index}
									className={cn(
										"h-2.5 overflow-hidden rounded-full transition-all",
										i === index ? "bg-gold w-8" : "w-2.5 bg-white/70"
									)}
									onClick={() => setIndex(i)}
								/>
							))}
						</div>
						<button
							type="button"
							aria-label="Next slide"
							className="touch-target text-navy hidden items-center justify-center rounded-full bg-white/90 shadow sm:inline-flex"
							onClick={() => go(index + 1)}
						>
							›
						</button>
					</div>
				</div>
			</div>

			{/* Wave + shortcuts */}
			<div className="pointer-events-none absolute inset-x-0 bottom-0 z-20">
				<svg
					viewBox="0 0 1440 220"
					className={cn(
						"h-[9.5rem] w-[110%] max-w-none -translate-x-[5%] md:h-[12rem]",
						!reducedMotion && "animate-wave-drift"
					)}
					preserveAspectRatio="none"
					aria-hidden
				>
					<path
						d="M0 80 C 240 20, 420 140, 720 90 S 1200 20, 1440 80 L 1440 220 L 0 220 Z"
						fill="#0B2A6F"
					/>
					<path
						d="M0 80 C 240 20, 420 140, 720 90 S 1200 20, 1440 80"
						fill="none"
						stroke="#F5B700"
						strokeWidth="6"
					/>
					<path
						d="M1100 150c40-18 70-14 90 8 20-18 50-22 90-8v42c-40-14-70-10-90 8-20-18-50-22-90-8v-42z"
						fill="none"
						stroke="#ffffff"
						strokeOpacity="0.18"
						strokeWidth="3"
						className="hidden md:block"
					/>
				</svg>
			</div>

			<div className="absolute inset-x-0 bottom-6 z-30 md:bottom-10">
				<div className="container-aurevia pointer-events-auto">
					<p className="font-script mb-4 text-lg text-white md:hidden">{SCHOOL_SLOGAN}</p>
					<SiteShortcuts />
				</div>
			</div>
		</section>
	)
}
