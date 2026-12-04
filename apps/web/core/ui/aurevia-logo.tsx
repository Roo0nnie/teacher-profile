import Image from "next/image"

import { cn } from "@/core/lib/utils"

type AureviaLogoProps = {
	className?: string
	size?: number
	decorative?: boolean
	withShine?: boolean
}

export function AureviaLogo({
	className,
	size = 48,
	decorative = false,
	withShine = false,
}: AureviaLogoProps) {
	return (
		<span
			className={cn("relative inline-flex shrink-0 overflow-hidden rounded-full", className)}
			style={{ width: size, height: size }}
			aria-hidden={decorative || undefined}
			role={decorative ? undefined : "img"}
			aria-label={decorative ? undefined : "Aurevia National High School logo"}
		>
			<Image
				src="/images/logo.png"
				alt={decorative ? "" : "Aurevia National High School logo"}
				width={size}
				height={size}
				className="size-full object-contain"
				priority
			/>
			{withShine ? (
				<span
					className="pointer-events-none absolute inset-0 bg-linear-to-r from-transparent via-white/40 to-transparent"
					style={{ animation: "logo-shine 2.8s var(--ease-out-expo) 0.6s both" }}
					aria-hidden
				/>
			) : null}
		</span>
	)
}

export function AureviaMark({ className }: { className?: string }) {
	return (
		<span className={cn("relative inline-flex shrink-0", className)} aria-hidden>
			<Image
				src="/images/logo.png"
				alt=""
				width={80}
				height={80}
				className="size-full object-contain"
			/>
		</span>
	)
}
