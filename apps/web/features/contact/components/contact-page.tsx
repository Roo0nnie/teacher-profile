"use client"

import * as React from "react"
import { z } from "zod"

import { cn } from "@/core/lib/utils"
import { CONTACT_CARDS, CONTACT_SUBJECTS } from "@/features/contact/data/contact-data"

const contactSchema = z.object({
	name: z.string().trim().min(2, "Please enter your full name."),
	email: z.string().trim().email("Enter a valid email address."),
	subject: z.string().min(1, "Select a subject."),
	message: z.string().trim().min(10, "Message should be at least 10 characters."),
})

type FormState = z.infer<typeof contactSchema>
type FormErrors = Partial<Record<keyof FormState, string>>

const initial: FormState = {
	name: "",
	email: "",
	subject: "",
	message: "",
}

export function ContactPage() {
	const [values, setValues] = React.useState<FormState>(initial)
	const [errors, setErrors] = React.useState<FormErrors>({})
	const [shake, setShake] = React.useState(false)
	const [success, setSuccess] = React.useState(false)

	const onChange = (field: keyof FormState, value: string) => {
		setValues(prev => ({ ...prev, [field]: value }))
		setErrors(prev => ({ ...prev, [field]: undefined }))
	}

	const onSubmit = (event: React.FormEvent) => {
		event.preventDefault()
		const result = contactSchema.safeParse(values)
		if (!result.success) {
			const next: FormErrors = {}
			for (const issue of result.error.issues) {
				const key = issue.path[0] as keyof FormState
				if (!next[key]) next[key] = issue.message
			}
			setErrors(next)
			setShake(true)
			window.setTimeout(() => setShake(false), 400)
			setSuccess(false)
			return
		}
		setErrors({})
		setSuccess(true)
		setValues(initial)
	}

	return (
		<div>
			<section className="bg-navy px-4 py-16 text-white">
				<div className="container-aurevia">
					<p className="text-gold text-sm font-semibold tracking-[0.18em] uppercase">Contact Us</p>
					<h1 className="text-display mt-2 font-bold text-white">We’d Love to Hear From You</h1>
					<p className="mt-3 max-w-2xl text-white/80">
						Send an inquiry to the school office. This prototype validates locally and does not send
						or store messages.
					</p>
				</div>
			</section>

			<section className="section-pad">
				<div className="container-aurevia grid gap-10 lg:grid-cols-2">
					<form
						onSubmit={onSubmit}
						noValidate
						className={cn(
							"border-border order-1 rounded-3xl border bg-white p-6 shadow-sm md:p-8",
							shake && "animate-shake"
						)}
					>
						<h2 className="text-navy font-serif text-2xl">Inquiry Form</h2>
						<div className="mt-6 space-y-5">
							{(
								[
									{ field: "name" as const, label: "Full name", type: "text" },
									{ field: "email" as const, label: "Email address", type: "email" },
								] as const
							).map(item => (
								<label key={item.field} className="block">
									<span className="text-navy mb-1.5 block text-sm font-medium">{item.label}</span>
									<input
										type={item.type}
										value={values[item.field]}
										onChange={e => onChange(item.field, e.target.value)}
										className={cn(
											"focus:border-brand-blue focus:ring-gold/50 h-12 w-full rounded-2xl border bg-white px-4 text-base transition-[box-shadow,border-color] outline-none focus:ring-2",
											errors[item.field] ? "border-destructive" : "border-border"
										)}
										aria-invalid={!!errors[item.field]}
									/>
									{errors[item.field] ? (
										<span className="text-destructive mt-1 block text-sm">
											{errors[item.field]}
										</span>
									) : null}
								</label>
							))}

							<label className="block">
								<span className="text-navy mb-1.5 block text-sm font-medium">Subject</span>
								<select
									value={values.subject}
									onChange={e => onChange("subject", e.target.value)}
									className={cn(
										"focus:border-brand-blue focus:ring-gold/50 h-12 w-full rounded-2xl border bg-white px-4 text-base outline-none focus:ring-2",
										errors.subject ? "border-destructive" : "border-border"
									)}
									aria-invalid={!!errors.subject}
								>
									<option value="">Select a subject</option>
									{CONTACT_SUBJECTS.map(subject => (
										<option key={subject} value={subject}>
											{subject}
										</option>
									))}
								</select>
								{errors.subject ? (
									<span className="text-destructive mt-1 block text-sm">{errors.subject}</span>
								) : null}
							</label>

							<label className="block">
								<span className="text-navy mb-1.5 block text-sm font-medium">Message</span>
								<textarea
									value={values.message}
									onChange={e => onChange("message", e.target.value)}
									rows={5}
									className={cn(
										"focus:border-brand-blue focus:ring-gold/50 w-full rounded-2xl border bg-white px-4 py-3 text-base outline-none focus:ring-2",
										errors.message ? "border-destructive" : "border-border"
									)}
									aria-invalid={!!errors.message}
								/>
								{errors.message ? (
									<span className="text-destructive mt-1 block text-sm">{errors.message}</span>
								) : null}
							</label>
						</div>

						<button
							type="submit"
							className="shine-sweep press-scale bg-gold text-navy-dark mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-full font-bold sm:w-auto sm:px-10"
						>
							Send message
						</button>

						{success ? (
							<div className="animate-fade-scale bg-muted mt-6 flex items-start gap-3 rounded-2xl p-4">
								<svg viewBox="0 0 48 48" className="size-10 shrink-0" aria-hidden>
									<circle cx="24" cy="24" r="22" fill="#0B2A6F" />
									<path
										d="M14 24.5 21 31.5 34 17"
										fill="none"
										stroke="#F5B700"
										strokeWidth="3.5"
										strokeLinecap="round"
										strokeLinejoin="round"
										style={{
											strokeDasharray: 40,
											strokeDashoffset: 0,
											animation: "check-draw 600ms var(--ease-out-expo) both",
										}}
									/>
									{[0, 1, 2].map(i => (
										<circle
											key={i}
											cx={12 + i * 12}
											cy={8}
											r="2"
											fill="#F5B700"
											style={{ animation: `sparkle 1.2s ease ${i * 0.15}s infinite` }}
										/>
									))}
								</svg>
								<div>
									<p className="text-navy font-semibold">Message validated successfully</p>
									<p className="text-muted-foreground text-sm">
										Nothing was sent or stored — this is a front-end prototype only.
									</p>
								</div>
							</div>
						) : null}
					</form>

					<div className="order-2 space-y-5">
						{CONTACT_CARDS.map(card => (
							<article
								key={card.title}
								className="border-border rounded-3xl border bg-white p-6 shadow-sm"
							>
								<h2 className="text-navy font-serif text-xl">{card.title}</h2>
								<p className="text-muted-foreground mt-2 text-sm">{card.detail}</p>
								<p className="text-brand-blue mt-3 font-semibold">{card.value}</p>
							</article>
						))}

						<div className="border-border bg-muted overflow-hidden rounded-3xl border shadow-sm">
							<div className="relative aspect-video w-full">
								<iframe
									title="Map of Aurevia National High School area"
									src="https://www.openstreetmap.org/export/embed.html?bbox=121.035%2C14.635%2C121.055%2C14.655&layer=mapnik&marker=14.645%2C121.045"
									className="absolute inset-0 h-full w-full border-0"
									loading="lazy"
									referrerPolicy="no-referrer-when-downgrade"
								/>
							</div>
							<p className="border-border text-muted-foreground border-t bg-white px-4 py-2 text-xs">
								Campus vicinity map (demo) — Aurevia Avenue, Barangay Mabuhay area.{" "}
								<a
									href="https://www.openstreetmap.org/?mlat=14.645&mlon=121.045#map=16/14.645/121.045"
									target="_blank"
									rel="noreferrer"
									className="text-brand-blue font-medium hover:underline"
								>
									View larger map
								</a>
							</p>
						</div>
					</div>
				</div>
			</section>
		</div>
	)
}
