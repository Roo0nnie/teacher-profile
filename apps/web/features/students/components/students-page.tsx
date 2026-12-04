import Image from "next/image"

import { Reveal } from "@/core/ui/reveal"
import {
	CLUBS,
	ENROLLMENT_STEPS,
	FORMS,
	HONOR_ROLL,
	SSG_OFFICERS,
	STUDENT_LIFE,
} from "@/features/students/data/students-data"

export function StudentsPage() {
	return (
		<div>
			<section className="bg-navy px-4 py-16 text-white">
				<div className="container-aurevia">
					<p className="text-gold text-sm font-semibold tracking-[0.18em] uppercase">Students</p>
					<h1 className="text-display mt-2 font-bold text-white">{STUDENT_LIFE.title}</h1>
					<p className="mt-3 max-w-2xl text-white/80">{STUDENT_LIFE.body}</p>
				</div>
			</section>

			<section className="section-pad">
				<div className="container-aurevia">
					<h2 className="text-section text-navy font-bold">Clubs & Organizations</h2>
					<div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
						{CLUBS.map((club, index) => (
							<Reveal key={club.id} delayMs={index * 70}>
								<article className="hover-lift border-border overflow-hidden rounded-3xl border bg-white shadow-sm">
									<div className="relative aspect-[16/10]">
										<Image
											src={club.image}
											alt=""
											fill
											sizes="(max-width:768px) 100vw, 33vw"
											className="object-cover"
										/>
									</div>
									<div className="p-5">
										<p className="text-brand-blue text-xs font-semibold tracking-wide uppercase">
											{club.category}
										</p>
										<h3 className="text-navy mt-1 font-serif text-xl">{club.name}</h3>
										<p className="text-muted-foreground mt-2 text-sm">{club.description}</p>
									</div>
								</article>
							</Reveal>
						))}
					</div>
				</div>
			</section>

			<section className="section-pad bg-muted/50">
				<div className="container-aurevia">
					<h2 className="text-section text-navy font-bold">SSG Officers</h2>
					<div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
						{SSG_OFFICERS.map((officer, index) => (
							<Reveal key={officer.name} delayMs={index * 60}>
								<article className="border-border rounded-3xl border bg-white p-5 shadow-sm">
									<p className="text-gold text-xs font-semibold tracking-wide uppercase">
										{officer.position}
									</p>
									<h3 className="text-navy mt-1 font-serif text-xl">{officer.name}</h3>
									<p className="text-muted-foreground text-sm">{officer.grade}</p>
								</article>
							</Reveal>
						))}
					</div>
				</div>
			</section>

			<section className="section-pad">
				<div className="container-aurevia">
					<h2 className="text-section text-navy font-bold">Honor Roll</h2>
					<div className="mt-6 grid gap-3 md:hidden">
						{HONOR_ROLL.map(row => (
							<article key={row.name} className="border-border rounded-2xl border bg-white p-4">
								<h3 className="text-navy font-serif text-lg">{row.name}</h3>
								<p className="text-muted-foreground text-sm">{row.grade}</p>
								<p className="mt-2 text-sm">
									Average <strong>{row.average}</strong> · {row.distinction}
								</p>
							</article>
						))}
					</div>
					<div className="border-border mt-6 hidden overflow-x-auto rounded-3xl border md:block">
						<table className="min-w-full text-left text-sm">
							<thead className="bg-navy text-white">
								<tr>
									<th className="bg-navy sticky left-0 px-4 py-3">Learner</th>
									<th className="px-4 py-3">Grade / Strand</th>
									<th className="px-4 py-3">General Average</th>
									<th className="px-4 py-3">Distinction</th>
								</tr>
							</thead>
							<tbody>
								{HONOR_ROLL.map(row => (
									<tr key={row.name} className="border-border border-t bg-white">
										<td className="text-navy sticky left-0 bg-white px-4 py-3 font-semibold">
											{row.name}
										</td>
										<td className="px-4 py-3">{row.grade}</td>
										<td className="px-4 py-3">{row.average}</td>
										<td className="text-brand-blue px-4 py-3">{row.distinction}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>
			</section>

			<section className="section-pad bg-muted/40">
				<div className="container-aurevia">
					<h2 className="text-section text-navy font-bold">Enrollment Steps</h2>
					<ol className="border-gold relative mt-8 space-y-6 border-l-2 pl-6">
						{ENROLLMENT_STEPS.map((step, index) => (
							<Reveal key={step.step} delayMs={index * 80}>
								<li className="relative">
									<span className="bg-navy absolute -left-[1.9rem] flex size-7 items-center justify-center rounded-full text-xs font-bold text-white">
										{step.step}
									</span>
									<h3 className="text-navy font-serif text-xl">{step.title}</h3>
									<p className="text-muted-foreground mt-1 text-sm">{step.detail}</p>
								</li>
							</Reveal>
						))}
					</ol>
				</div>
			</section>

			<section className="section-pad">
				<div className="container-aurevia">
					<h2 className="text-section text-navy font-bold">Downloadable Forms</h2>
					<p className="text-muted-foreground mt-2 text-sm">
						Prototype links — replace with actual PDF files when available.
					</p>
					<ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
						{FORMS.map(form => (
							<li key={form.name}>
								<a
									href={form.href}
									className="touch-target hover-lift border-border text-navy flex items-center rounded-2xl border bg-white px-4 py-4 font-medium shadow-sm"
								>
									{form.name}
								</a>
							</li>
						))}
					</ul>
				</div>
			</section>
		</div>
	)
}
