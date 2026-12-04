import Image from "next/image"
import Link from "next/link"

import { Reveal } from "@/core/ui/reveal"
import { ANNOUNCEMENTS } from "@/features/announcements/data/announcements-data"
import { SCHOOL_EVENTS } from "@/features/events/data/events-data"
import { HomeGalleryMarquee } from "@/features/home/components/home-gallery-marquee"
import { HomeHero } from "@/features/home/components/home-hero"
import { HomeStats } from "@/features/home/components/home-stats"
import { WELCOME_MESSAGE } from "@/features/home/data/home-data"

function formatDate(iso: string) {
	return new Intl.DateTimeFormat("en-PH", {
		month: "short",
		day: "numeric",
		year: "numeric",
	}).format(new Date(iso))
}

export function HomePage() {
	const latestAnnouncements = [...ANNOUNCEMENTS]
		.sort((a, b) => b.date.localeCompare(a.date))
		.slice(0, 3)
	const upcomingEvents = [...SCHOOL_EVENTS]
		.filter(event => event.date >= "2026-06-01")
		.sort((a, b) => a.date.localeCompare(b.date))
		.slice(0, 3)

	return (
		<>
			<HomeHero />

			<section className="section-pad">
				<div className="container-aurevia grid items-center gap-8 lg:grid-cols-2">
					<Reveal>
						<p className="text-brand-blue text-sm font-semibold tracking-[0.18em] uppercase">
							Welcome
						</p>
						<h2 className="text-section text-navy mt-2 font-bold">{WELCOME_MESSAGE.title}</h2>
						<p className="text-muted-foreground mt-4 text-base leading-relaxed md:text-lg">
							{WELCOME_MESSAGE.body}
						</p>
						<Link
							href="/about"
							className="shine-sweep press-scale bg-navy mt-6 inline-flex min-h-11 items-center rounded-full px-6 font-semibold text-white"
						>
							Learn about our school
						</Link>
					</Reveal>
					<Reveal delayMs={120}>
						<div className="relative aspect-[4/3] overflow-hidden rounded-[2rem] shadow-lg">
							<Image
								src="/images/campus-exterior.jpg"
								alt="Aurevia NHS campus building"
								fill
								sizes="(max-width: 1024px) 100vw, 50vw"
								className="object-cover"
							/>
						</div>
					</Reveal>
				</div>
			</section>

			<section className="section-pad bg-muted/50">
				<div className="container-aurevia">
					<div className="mb-8 flex flex-wrap items-end justify-between gap-4">
						<div>
							<h2 className="text-section text-navy font-bold">Latest Announcements</h2>
							<p className="text-muted-foreground mt-2">Stay informed about school advisories.</p>
						</div>
						<Link href="/announcements" className="text-brand-blue hover:text-navy font-semibold">
							View all
						</Link>
					</div>
					<div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
						{latestAnnouncements.map((item, index) => (
							<Reveal key={item.id} delayMs={index * 80}>
								<article className="hover-lift border-border @container overflow-hidden rounded-3xl border bg-white shadow-sm">
									<div className="relative aspect-[16/10] overflow-hidden">
										<Image
											src={item.image}
											alt=""
											fill
											sizes="(max-width: 768px) 100vw, 33vw"
											className="object-cover transition-transform duration-[var(--duration-slow)] hover:scale-105"
										/>
									</div>
									<div className="space-y-2 p-5">
										<p className="text-brand-blue text-xs font-semibold tracking-wide uppercase">
											{item.category} · {formatDate(item.date)}
										</p>
										<h3 className="text-navy font-serif text-xl">{item.title}</h3>
										<p className="text-muted-foreground text-sm">{item.excerpt}</p>
										<Link
											href="/announcements"
											className="text-navy inline-flex min-h-11 items-center font-semibold"
										>
											Read more
										</Link>
									</div>
								</article>
							</Reveal>
						))}
					</div>
				</div>
			</section>

			<section className="section-pad">
				<div className="container-aurevia">
					<div className="mb-8 flex flex-wrap items-end justify-between gap-4">
						<div>
							<h2 className="text-section text-navy font-bold">Upcoming Events</h2>
							<p className="text-muted-foreground mt-2">
								Mark your calendars for campus activities.
							</p>
						</div>
						<Link href="/events" className="text-brand-blue hover:text-navy font-semibold">
							Full calendar
						</Link>
					</div>
					<div className="grid gap-5 md:grid-cols-3">
						{upcomingEvents.map((event, index) => (
							<Reveal key={event.id} delayMs={index * 80}>
								<article className="border-border flex gap-4 rounded-3xl border bg-white p-5 shadow-sm">
									<div className="bg-navy flex size-16 shrink-0 flex-col items-center justify-center rounded-2xl text-white">
										<span className="text-xs tracking-wide uppercase">
											{formatDate(event.date).split(" ")[0]}
										</span>
										<span className="font-serif text-2xl leading-none">
											{new Date(event.date).getDate()}
										</span>
									</div>
									<div>
										<h3 className="text-navy font-serif text-lg">{event.title}</h3>
										<p className="text-muted-foreground mt-1 text-sm">
											{event.time} · {event.location}
										</p>
									</div>
								</article>
							</Reveal>
						))}
					</div>
				</div>
			</section>

			<HomeStats />
			<HomeGalleryMarquee />

			<section className="section-pad bg-navy text-white">
				<div className="container-aurevia flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
					<div>
						<h2 className="text-section font-bold text-white">Enroll for SY 2026–2027</h2>
						<p className="mt-2 max-w-xl text-white/80">
							Secure your learner’s place at Aurevia National High School. Our enrollment team is
							ready to guide your family.
						</p>
					</div>
					<Link
						href="/contact"
						className="shine-sweep press-scale bg-gold text-navy-dark inline-flex min-h-12 items-center rounded-full px-8 font-bold"
					>
						Enroll Now
					</Link>
				</div>
			</section>
		</>
	)
}
