"use client"

import * as React from "react"

type UseInViewOptions = {
	rootMargin?: string
	threshold?: number | number[]
	once?: boolean
}

export function useInView<T extends Element = HTMLDivElement>({
	rootMargin = "0px 0px -8% 0px",
	threshold = 0.15,
	once = true,
}: UseInViewOptions = {}) {
	const ref = React.useRef<T | null>(null)
	const [isInView, setIsInView] = React.useState(false)

	React.useEffect(() => {
		const node = ref.current
		if (!node) return

		if (
			typeof window !== "undefined" &&
			window.matchMedia("(prefers-reduced-motion: reduce)").matches
		) {
			setIsInView(true)
			return
		}

		const observer = new IntersectionObserver(
			([entry]) => {
				if (entry?.isIntersecting) {
					setIsInView(true)
					if (once) observer.disconnect()
				} else if (!once) {
					setIsInView(false)
				}
			},
			{ rootMargin, threshold }
		)

		observer.observe(node)
		return () => observer.disconnect()
	}, [once, rootMargin, threshold])

	return { ref, isInView }
}
