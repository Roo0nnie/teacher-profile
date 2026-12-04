"use client"

import * as React from "react"

export function useReducedMotion() {
	const [reduced, setReduced] = React.useState(false)

	React.useEffect(() => {
		const mql = window.matchMedia("(prefers-reduced-motion: reduce)")
		const update = () => setReduced(mql.matches)
		update()
		mql.addEventListener("change", update)
		return () => mql.removeEventListener("change", update)
	}, [])

	return reduced
}
