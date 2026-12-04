"use client"

import * as React from "react"

import { cn } from "@/core/lib/utils"

export function BackToTop() {
	const [visible, setVisible] = React.useState(false)

	React.useEffect(() => {
		const onScroll = () => setVisible(window.scrollY > 480)
		onScroll()
		window.addEventListener("scroll", onScroll, { passive: true })
		return () => window.removeEventListener("scroll", onScroll)
	}, [])

	return (
		<button
			type="button"
			aria-label="Back to top"
			onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
			className={cn(
				"touch-target press-scale border-gold bg-navy fixed right-[max(1rem,env(safe-area-inset-right))] bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 inline-flex items-center justify-center rounded-full border-2 text-white shadow-lg transition-[opacity,transform] duration-[var(--duration-base)]",
				visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"
			)}
		>
			<svg
				viewBox="0 0 24 24"
				className="hover-fine:animate-bounce-soft size-5"
				fill="none"
				aria-hidden
			>
				<path
					d="M6 14l6-6 6 6"
					stroke="currentColor"
					strokeWidth="2"
					strokeLinecap="round"
					strokeLinejoin="round"
				/>
			</svg>
		</button>
	)
}
