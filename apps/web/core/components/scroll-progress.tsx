"use client"

import * as React from "react"

export function ScrollProgress() {
	const [progress, setProgress] = React.useState(0)

	React.useEffect(() => {
		const onScroll = () => {
			const scrollTop = window.scrollY
			const docHeight = document.documentElement.scrollHeight - window.innerHeight
			setProgress(docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0)
		}
		onScroll()
		window.addEventListener("scroll", onScroll, { passive: true })
		return () => window.removeEventListener("scroll", onScroll)
	}, [])

	return (
		<div
			className="bg-navy/10 pointer-events-none fixed top-0 right-0 left-0 z-[60] h-1"
			aria-hidden
		>
			<div
				className="bg-gold h-full origin-left transition-[width] duration-[var(--duration-fast)]"
				style={{ width: `${progress}%` }}
			/>
		</div>
	)
}
