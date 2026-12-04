"use client"

import * as React from "react"

import { useIsMobile } from "@/core/hooks/use-mobile"
import { cn } from "@/core/lib/utils"
import { Reveal } from "@/core/ui/reveal"
import { SCHOOL_EVENTS, type SchoolEvent } from "@/features/events/data/events-data"

function formatMonthTitle(year: number, monthIndex: number) {
	return new Intl.DateTimeFormat("en-PH", { month: "long", year: "numeric" }).format(
		new Date(year, monthIndex, 1)
	)
}

function formatDate(iso: string) {
	return new Intl.DateTimeFormat("en-PH", {
		month: "short",
		day: "numeric",
		year: "numeric",
	}).format(new Date(iso))
}

function daysInMonth(year: number, monthIndex: number) {
	return new Date(year, monthIndex + 1, 0).getDate()
}

function startWeekday(year: number, monthIndex: number) {
	return new Date(year, monthIndex, 1).getDay()
}

export function EventsPage() {
	const isMobile = useIsMobile()
	const today = React.useMemo(() => new Date(), [])
	const [cursor, setCursor] = React.useState({
		year: 2026,
		month: 8, // September spotlight
	})
	const [selectedDay, setSelectedDay] = React.useState<number>(today.getDate())
	const [slideDir, setSlideDir] = React.useState<"left" | "right">("right")

	const monthEvents = SCHOOL_EVENTS.filter(event => {
		const d = new Date(event.date)
		return d.getFullYear() === cursor.year && d.getMonth() === cursor.month
	})

	const eventsByDay = React.useMemo(() => {
		const map = new Map<number, SchoolEvent[]>()
		for (const event of monthEvents) {
			const day = new Date(event.date).getDate()
			const list = map.get(day) ?? []
			list.push(event)
			map.set(day, list)
		}
		return map
	}, [monthEvents])

	const selectedEvents = eventsByDay.get(selectedDay) ?? []

	const grouped = React.useMemo(() => {
		const groups = new Map<string, SchoolEvent[]>()
		for (const event of [...SCHOOL_EVENTS].sort((a, b) => a.date.localeCompare(b.date))) {
			const key = event.monthKey
			const list = groups.get(key) ?? []
			list.push(event)
			groups.set(key, list)
		}
		return [...groups.entries()]
	}, [])

	const shiftMonth = (delta: number) => {
		setSlideDir(delta > 0 ? "left" : "right")
		setCursor(prev => {
			const date = new Date(prev.year, prev.month + delta, 1)
			return { year: date.getFullYear(), month: date.getMonth() }
		})
		setSelectedDay(1)
	}

	const totalDays = daysInMonth(cursor.year, cursor.month)
	const offset = startWeekday(cursor.year, cursor.month)
	const cells = Array.from({ length: offset + totalDays }, (_, i) =>
		i < offset ? null : i - offset + 1
	)

	return (
		<div>
			<section className="bg-navy px-4 py-16 text-white">
				<div className="container-aurevia">
					<p className="text-gold text-sm font-semibold tracking-[0.18em] uppercase">Events</p>
					<h1 className="text-display mt-2 font-bold text-white">School Calendar</h1>
					<p className="mt-3 max-w-2xl text-white/80">
						Ceremonies, exams, intramurals, and community celebrations for SY 2026–2027.
					</p>
				</div>
			</section>

			<section className="section-pad">
				<div className="container-aurevia grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
					<div>
						<div className="mb-4 flex items-center justify-between gap-3">
							<button
								type="button"
								className="touch-target border-border text-navy rounded-full border px-4 font-semibold"
								onClick={() => shiftMonth(-1)}
							>
								Prev
							</button>
							<h2 className="text-navy font-serif text-2xl">
								{formatMonthTitle(cursor.year, cursor.month)}
							</h2>
							<button
								type="button"
								className="touch-target border-border text-navy rounded-full border px-4 font-semibold"
								onClick={() => shiftMonth(1)}
							>
								Next
							</button>
						</div>

						<div
							key={`${cursor.year}-${cursor.month}`}
							className={cn(
								"border-border rounded-3xl border bg-white p-4 shadow-sm",
								slideDir === "left" ? "animate-rise-fade" : "animate-fade-scale"
							)}
						>
							<div className="text-muted-foreground grid grid-cols-7 gap-1 text-center text-xs font-semibold">
								{["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => (
									<div key={d} className="py-2">
										{isMobile ? d[0] : d}
									</div>
								))}
							</div>
							<div className="grid grid-cols-7 gap-1">
								{cells.map((day, index) => {
									if (day === null) return <div key={`empty-${index}`} />
									const hasEvents = eventsByDay.has(day)
									const isToday =
										today.getFullYear() === cursor.year &&
										today.getMonth() === cursor.month &&
										today.getDate() === day
									return (
										<button
											key={day}
											type="button"
											onClick={() => setSelectedDay(day)}
											className={cn(
												"relative flex min-h-11 flex-col items-center justify-center rounded-xl text-sm transition-colors",
												selectedDay === day ? "bg-gold text-navy-dark font-bold" : "hover:bg-muted",
												isToday &&
													selectedDay !== day &&
													"animate-pulse-soft ring-brand-blue ring-2"
											)}
										>
											{day}
											{hasEvents ? (
												<span className="bg-navy mt-0.5 size-1.5 rounded-full" aria-hidden />
											) : null}
										</button>
									)
								})}
							</div>
						</div>

						{isMobile ? (
							<div className="mt-6 space-y-3">
								<h3 className="text-navy font-serif text-xl">
									Agenda for {formatMonthTitle(cursor.year, cursor.month).split(" ")[0]}{" "}
									{selectedDay}
								</h3>
								{selectedEvents.length === 0 ? (
									<p className="text-muted-foreground text-sm">No events on this day.</p>
								) : (
									selectedEvents.map(event => (
										<article
											key={event.id}
											className="border-border rounded-2xl border bg-white p-4 shadow-sm"
										>
											<h4 className="text-navy font-semibold">{event.title}</h4>
											<p className="text-muted-foreground text-sm">
												{event.time} · {event.location}
											</p>
										</article>
									))
								)}
							</div>
						) : (
							<div className="mt-6 space-y-3">
								<h3 className="text-navy font-serif text-xl">This month</h3>
								{monthEvents.length === 0 ? (
									<p className="text-muted-foreground text-sm">No events scheduled.</p>
								) : (
									monthEvents.map(event => (
										<article
											key={event.id}
											className="border-border bg-muted/40 rounded-2xl border p-4"
										>
											<p className="text-brand-blue text-xs font-semibold">
												{formatDate(event.date)}
											</p>
											<h4 className="text-navy font-semibold">{event.title}</h4>
											<p className="text-muted-foreground text-sm">
												{event.time} · {event.location}
											</p>
										</article>
									))
								)}
							</div>
						)}
					</div>

					<div>
						<h2 className="text-section text-navy font-bold">All Events by Month</h2>
						<div className="mt-6 space-y-8">
							{grouped.map(([monthKey, events], index) => (
								<Reveal key={monthKey} delayMs={index * 60}>
									<section>
										<h3 className="text-brand-blue font-serif text-xl">
											{formatMonthTitle(
												Number(monthKey.slice(0, 4)),
												Number(monthKey.slice(5, 7)) - 1
											)}
										</h3>
										<ul className="mt-3 space-y-3">
											{events.map(event => (
												<li
													key={event.id}
													className="border-border rounded-2xl border bg-white p-4 shadow-sm"
												>
													<div className="flex gap-3">
														<div className="bg-navy flex size-14 shrink-0 flex-col items-center justify-center rounded-xl text-white">
															<span className="text-[0.65rem] uppercase">
																{formatDate(event.date).split(" ")[0]}
															</span>
															<span className="font-serif text-xl leading-none">
																{new Date(event.date).getDate()}
															</span>
														</div>
														<div>
															<h4 className="text-navy font-semibold">{event.title}</h4>
															<p className="text-muted-foreground text-sm">
																{event.time} · {event.location}
															</p>
															<p className="text-muted-foreground mt-1 text-sm">
																{event.description}
															</p>
														</div>
													</div>
												</li>
											))}
										</ul>
									</section>
								</Reveal>
							))}
						</div>
					</div>
				</div>
			</section>
		</div>
	)
}
