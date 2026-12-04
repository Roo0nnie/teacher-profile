"use client"

import * as React from "react"

import { useInView } from "@/core/hooks/use-in-view"
import { cn } from "@/core/lib/utils"

type RevealProps = React.HTMLAttributes<HTMLDivElement> & {
	delayMs?: number
	asChild?: boolean
}

export function Reveal({ className, delayMs = 0, children, ...props }: RevealProps) {
	const { ref, isInView } = useInView<HTMLDivElement>()

	return (
		<div
			ref={ref}
			className={cn("reveal", isInView && "is-visible", className)}
			style={{ transitionDelay: delayMs ? `${delayMs}ms` : undefined }}
			{...props}
		>
			{children}
		</div>
	)
}
