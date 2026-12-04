import {
	Accordion,
	AccordionContent,
	AccordionItem,
	AccordionTrigger,
} from "@/core/components/ui/accordion"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/core/components/ui/tabs"
import { Reveal } from "@/core/ui/reveal"
import {
	ACADEMIC_FAQS,
	CURRICULUM_ROWS,
	GRADING_SYSTEM,
	JHS_SUBJECTS,
	SCHOOL_CALENDAR,
	SHS_STRANDS,
} from "@/features/academics/data/academics-data"

export function AcademicsPage() {
	return (
		<div>
			<section className="bg-navy px-4 py-16 text-white">
				<div className="container-aurevia">
					<p className="text-gold text-sm font-semibold tracking-[0.18em] uppercase">Academics</p>
					<h1 className="text-display mt-2 font-bold text-white">Learning Pathways</h1>
					<p className="mt-3 max-w-2xl text-white/80">
						Junior High foundation subjects and Senior High strands aligned with DepEd K to 12 for
						SY 2026–2027.
					</p>
				</div>
			</section>

			<section className="section-pad">
				<div className="container-aurevia">
					<h2 className="text-section text-navy font-bold">Junior High (Grades 7–10)</h2>
					<div className="mt-8 grid gap-4 md:grid-cols-2">
						{JHS_SUBJECTS.map((grade, index) => (
							<Reveal key={grade.grade} delayMs={index * 70}>
								<article className="border-border rounded-3xl border bg-white p-6 shadow-sm">
									<h3 className="text-navy font-serif text-xl">{grade.grade}</h3>
									<ul className="mt-3 flex flex-wrap gap-2">
										{grade.subjects.map(subject => (
											<li
												key={subject}
												className="bg-muted text-navy rounded-full px-3 py-1 text-xs font-medium"
											>
												{subject}
											</li>
										))}
									</ul>
								</article>
							</Reveal>
						))}
					</div>
				</div>
			</section>

			<section className="section-pad bg-muted/50">
				<div className="container-aurevia">
					<h2 className="text-section text-navy font-bold">Senior High Strands</h2>
					<Tabs defaultValue="stem" className="mt-8">
						<div className="relative">
							<div className="from-muted/50 pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-linear-to-r to-transparent md:hidden" />
							<div className="from-muted/50 pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-linear-to-l to-transparent md:hidden" />
							<TabsList className="h-auto w-full snap-x justify-start gap-2 overflow-x-auto rounded-none bg-transparent p-0">
								{SHS_STRANDS.map(strand => (
									<TabsTrigger
										key={strand.id}
										value={strand.id}
										className="border-border text-navy data-active:bg-gold data-active:text-navy-dark snap-start rounded-full border bg-white px-4 py-2"
									>
										{strand.name}
									</TabsTrigger>
								))}
							</TabsList>
						</div>
						{SHS_STRANDS.map(strand => (
							<TabsContent key={strand.id} value={strand.id} className="mt-6">
								<article className="border-border rounded-3xl border bg-white p-6 shadow-sm md:p-8">
									<h3 className="text-navy font-serif text-2xl">{strand.fullName}</h3>
									<p className="text-muted-foreground mt-3">{strand.description}</p>
									<ul className="mt-5 grid gap-2 sm:grid-cols-2">
										{strand.subjects.map(subject => (
											<li
												key={subject}
												className="bg-muted text-navy rounded-2xl px-4 py-3 text-sm font-medium"
											>
												{subject}
											</li>
										))}
									</ul>
								</article>
							</TabsContent>
						))}
					</Tabs>
				</div>
			</section>

			<section className="section-pad">
				<div className="container-aurevia">
					<h2 className="text-section text-navy font-bold">Curriculum Overview</h2>
					{/* Mobile cards */}
					<div className="mt-6 grid gap-4 md:hidden">
						{CURRICULUM_ROWS.map(row => (
							<article key={row.level} className="border-border rounded-3xl border bg-white p-5">
								<h3 className="text-navy font-serif text-lg">{row.level}</h3>
								<dl className="mt-3 space-y-2 text-sm">
									<div>
										<dt className="text-brand-blue font-semibold">Focus</dt>
										<dd className="text-muted-foreground">{row.focus}</dd>
									</div>
									<div>
										<dt className="text-brand-blue font-semibold">Hours</dt>
										<dd className="text-muted-foreground">{row.hours}</dd>
									</div>
									<div>
										<dt className="text-brand-blue font-semibold">Assessment</dt>
										<dd className="text-muted-foreground">{row.assessment}</dd>
									</div>
								</dl>
							</article>
						))}
					</div>
					{/* Desktop table */}
					<div className="border-border mt-6 hidden overflow-x-auto rounded-3xl border md:block">
						<table className="min-w-full text-left text-sm">
							<thead className="bg-navy text-white">
								<tr>
									<th className="bg-navy sticky left-0 px-4 py-3">Level</th>
									<th className="px-4 py-3">Focus</th>
									<th className="px-4 py-3">Hours</th>
									<th className="px-4 py-3">Assessment</th>
								</tr>
							</thead>
							<tbody>
								{CURRICULUM_ROWS.map(row => (
									<tr key={row.level} className="border-border border-t bg-white">
										<td className="text-navy sticky left-0 bg-white px-4 py-3 font-semibold">
											{row.level}
										</td>
										<td className="px-4 py-3">{row.focus}</td>
										<td className="px-4 py-3">{row.hours}</td>
										<td className="px-4 py-3">{row.assessment}</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>
			</section>

			<section className="section-pad bg-muted/40">
				<div className="container-aurevia grid gap-10 lg:grid-cols-2">
					<div>
						<h2 className="text-section text-navy font-bold">School Calendar Highlights</h2>
						<ul className="mt-6 space-y-4">
							{SCHOOL_CALENDAR.map(item => (
								<li
									key={item.period}
									className="border-border rounded-2xl border bg-white px-4 py-3 shadow-sm"
								>
									<p className="text-brand-blue text-sm font-semibold">{item.period}</p>
									<p className="text-navy">{item.item}</p>
								</li>
							))}
						</ul>
					</div>
					<div>
						<h2 className="text-section text-navy font-bold">Grading System</h2>
						<ul className="mt-6 space-y-3">
							{GRADING_SYSTEM.map(item => (
								<li
									key={item.component}
									className="bg-navy flex items-center justify-between gap-4 rounded-2xl px-4 py-3 text-white"
								>
									<span>{item.component}</span>
									<span className="text-gold font-semibold">{item.weight}</span>
								</li>
							))}
						</ul>
					</div>
				</div>
			</section>

			<section className="section-pad">
				<div className="container-aurevia max-w-3xl">
					<h2 className="text-section text-navy font-bold">Frequently Asked Questions</h2>
					<Accordion className="border-border mt-6 rounded-3xl border bg-white px-4">
						{ACADEMIC_FAQS.map((faq, index) => (
							<AccordionItem key={faq.q} value={`item-${index}`}>
								<AccordionTrigger className="text-navy text-left hover:no-underline">
									{faq.q}
								</AccordionTrigger>
								<AccordionContent className="text-muted-foreground">{faq.a}</AccordionContent>
							</AccordionItem>
						))}
					</Accordion>
				</div>
			</section>
		</div>
	)
}
