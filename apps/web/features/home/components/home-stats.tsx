"use client"

import * as React from "react"

import { useInView } from "@/core/hooks/use-in-view"
import { useReducedMotion } from "@/core/hooks/use-reduced-motion"
import { Reveal } from "@/core/ui/reveal"
import { HOME_STATS } from "@/features/home/data/home-data"

function useCountUp(target: number, enabled: boolean, reduced: boolean) {
	const [value, setValue] = React.useState(reduced || !enabled ? target : 0)

	React.useEffect(() => {
		if (!enabled) return
		if (reduced) {
			setValue(target)
			return
		}
		let frame = 0
		const start = performance.now()
		const duration = 1400
		const tick = (now: number) => {
			const t = Math.min(1, (now - start) / duration)
			const eased = 1 - Math.pow(1 - t, 3)
			setValue(Math.round(target * eased))
			if (t < 1) frame = requestAnimationFrame(tick)
		}
		frame = requestAnimationFrame(tick)
		return () => cancelAnimationFrame(frame)
	}, [enabled, reduced, target])

	return value
}

function StatCard({
	label,
	value,
	suffix,
	delay,
}: {
	label: string
	value: number
	suffix?: string
	delay: number
}) {
	const { ref, isInView } = useInView<HTMLDivElement>()
	const reduced = useReducedMotion()
	const count = useCountUp(value, isInView, reduced)

	return (
		<Reveal delayMs={delay}>
			<div
				ref={ref}
				className="border-border @container rounded-3xl border bg-white p-5 text-center shadow-sm"
			>
				<p className="text-display text-navy font-serif font-bold">
					{count.toLocaleString()}
					{suffix}
				</p>
				<p className="text-muted-foreground mt-1 text-sm font-medium">{label}</p>
			</div>
		</Reveal>
	)
}

export function HomeStats() {
	return (
		<section className="section-pad bg-muted/60">
			<div className="container-aurevia">
				<div className="mb-8 max-w-2xl">
					<h2 className="text-section text-navy font-bold">Aurevia at a Glance</h2>
					<p className="text-muted-foreground mt-2">
						A thriving public secondary school community for School Year 2026–2027.
					</p>
				</div>
				<div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
					{HOME_STATS.map((stat, index) => (
						<StatCard
							key={stat.id}
							label={stat.label}
							value={stat.value}
							suffix={stat.suffix}
							delay={index * 80}
						/>
					))}
				</div>
			</div>
		</section>
	)
}
