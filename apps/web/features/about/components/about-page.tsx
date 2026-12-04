import Image from "next/image"

import { Reveal } from "@/core/ui/reveal"
import {
	CORE_VALUES,
	FACILITIES,
	HISTORY,
	MISSION,
	OFFICIALS,
	PRINCIPAL_MESSAGE,
	VISION,
} from "@/features/about/data/about-data"

export function AboutPage() {
	return (
		<div>
			<section className="bg-navy px-4 py-16 text-white">
				<div className="container-aurevia">
					<p className="text-gold text-sm font-semibold tracking-[0.18em] uppercase">About Us</p>
					<h1 className="text-display mt-2 font-bold text-white">Our School Story</h1>
					<p className="mt-3 max-w-2xl text-white/80">
						From a community high school founded in {HISTORY.founded} to a full Junior and Senior
						High School campus serving Aurevia City.
					</p>
				</div>
			</section>

			<section className="section-pad">
				<div className="container-aurevia grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
					<Reveal>
						<h2 className="text-section text-navy font-bold">History</h2>
						<p className="text-muted-foreground mt-4">{HISTORY.summary}</p>
						<ol className="border-gold relative mt-8 space-y-6 border-l-2 pl-6">
							{HISTORY.timeline.map((item, index) => (
								<li key={item.year} className="reveal is-visible">
									<span className="bg-navy ring-gold/40 absolute -left-[9px] mt-1.5 size-4 rounded-full ring-4" />
									<p
										className="text-brand-blue font-semibold"
										style={{ transitionDelay: `${index * 80}ms` }}
									>
										{item.year}
									</p>
									<h3 className="text-navy font-serif text-xl">{item.title}</h3>
									<p className="text-muted-foreground text-sm">{item.detail}</p>
								</li>
							))}
						</ol>
					</Reveal>
					<Reveal delayMs={120}>
						<div className="relative min-h-80 overflow-hidden rounded-[2rem]">
							<Image
								src="/images/campus-exterior.jpg"
								alt="Aurevia campus"
								fill
								sizes="(max-width:1024px) 100vw, 40vw"
								className="object-cover"
							/>
						</div>
					</Reveal>
				</div>
			</section>

			<section className="section-pad bg-muted/50">
				<div className="container-aurevia grid gap-6 md:grid-cols-2">
					<Reveal>
						<article className="bg-navy rounded-3xl p-8 text-white">
							<h2 className="text-gold font-serif text-2xl">Mission</h2>
							<p className="mt-4 leading-relaxed text-white/90">{MISSION}</p>
						</article>
					</Reveal>
					<Reveal delayMs={100}>
						<article className="border-border rounded-3xl border bg-white p-8 shadow-sm">
							<h2 className="text-navy font-serif text-2xl">Vision</h2>
							<p className="text-muted-foreground mt-4 leading-relaxed">{VISION}</p>
						</article>
					</Reveal>
				</div>
			</section>

			<section className="section-pad">
				<div className="container-aurevia">
					<h2 className="text-section text-navy font-bold">Core Values</h2>
					<div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
						{CORE_VALUES.map((value, index) => (
							<Reveal key={value.title} delayMs={index * 70}>
								<div className="border-border h-full rounded-3xl border bg-white p-5 shadow-sm">
									<h3 className="text-navy font-serif text-xl">{value.title}</h3>
									<p className="text-muted-foreground mt-2 text-sm">{value.description}</p>
								</div>
							</Reveal>
						))}
					</div>
				</div>
			</section>

			<section className="section-pad bg-muted/40">
				<div className="container-aurevia grid items-center gap-8 lg:grid-cols-2">
					<Reveal>
						<div className="relative mx-auto aspect-square max-w-sm overflow-hidden rounded-[2rem]">
							<Image
								src={PRINCIPAL_MESSAGE.image}
								alt={PRINCIPAL_MESSAGE.name}
								fill
								sizes="384px"
								className="object-cover"
							/>
						</div>
					</Reveal>
					<Reveal delayMs={100}>
						<p className="text-brand-blue text-sm font-semibold tracking-[0.16em] uppercase">
							Principal’s Message
						</p>
						<h2 className="text-navy mt-2 font-serif text-3xl">{PRINCIPAL_MESSAGE.name}</h2>
						<p className="text-muted-foreground text-sm font-medium">{PRINCIPAL_MESSAGE.title}</p>
						<p className="text-muted-foreground mt-4 text-base leading-relaxed">
							{PRINCIPAL_MESSAGE.message}
						</p>
					</Reveal>
				</div>
			</section>

			<section className="section-pad">
				<div className="container-aurevia">
					<h2 className="text-section text-navy font-bold">School Officials</h2>
					<div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
						{OFFICIALS.map((official, index) => (
							<Reveal key={official.id} delayMs={index * 60}>
								<article className="border-border overflow-hidden rounded-3xl border bg-white shadow-sm">
									<div className="relative aspect-square">
										<Image
											src={official.image}
											alt={official.name}
											fill
											sizes="(max-width:768px) 50vw, 25vw"
											className="object-cover"
										/>
									</div>
									<div className="p-4">
										<h3 className="text-navy font-serif text-lg">{official.name}</h3>
										<p className="text-muted-foreground text-sm">{official.role}</p>
									</div>
								</article>
							</Reveal>
						))}
					</div>
				</div>
			</section>

			<section className="section-pad bg-navy text-white">
				<div className="container-aurevia">
					<h2 className="text-section font-bold text-white">Facilities</h2>
					<div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
						{FACILITIES.map((facility, index) => (
							<Reveal key={facility.title} delayMs={index * 60}>
								<article className="rounded-3xl border border-white/15 bg-white/5 p-6">
									<h3 className="text-gold font-serif text-xl">{facility.title}</h3>
									<p className="mt-2 text-sm text-white/80">{facility.description}</p>
								</article>
							</Reveal>
						))}
					</div>
				</div>
			</section>
		</div>
	)
}
