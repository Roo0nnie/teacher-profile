import type { Metadata, Viewport } from "next"
import { Geist_Mono, Great_Vibes, Playfair_Display, Poppins } from "next/font/google"

import { BreakpointIndicator } from "@/core/components/breakpoint-indicator"
import { Toaster } from "@/core/components/ui/sonner"
import { ThemeProvider } from "@/core/context/theme-provider"
import {
	APP_DESCRIPTION,
	APP_NAME,
	VIEWPORT_THEME_COLOR_DARK,
	VIEWPORT_THEME_COLOR_LIGHT,
} from "@/core/lib/app-config"
import { AuthProvider } from "@/services/better-auth/context/auth-provider"
import { QueryProvider } from "@/services/tanstack-query/provider"
import { NetworkStatusIndicator } from "@/features/pwa/components/network-status-indicator"
import { SerwistRegistrationProvider } from "@/features/pwa/components/serwist-provider"

import "@/core/styles/globals.css"
import "@/services/orpc/orpc-server"

const poppins = Poppins({
	subsets: ["latin"],
	weight: ["400", "500", "600", "700"],
	variable: "--font-poppins",
})

const playfair = Playfair_Display({
	subsets: ["latin"],
	weight: ["500", "600", "700", "800"],
	variable: "--font-playfair",
})

const greatVibes = Great_Vibes({
	subsets: ["latin"],
	weight: ["400"],
	variable: "--font-great-vibes",
})

const geistMono = Geist_Mono({
	variable: "--font-geist-mono",
	subsets: ["latin"],
})

export const metadata: Metadata = {
	title: {
		default: APP_NAME,
		template: `%s | ${APP_NAME}`,
	},
	description: APP_DESCRIPTION,
	applicationName: APP_NAME,
	manifest: "/manifest.webmanifest",
	appleWebApp: {
		capable: true,
		statusBarStyle: "default",
		title: APP_NAME,
	},
	icons: {
		icon: [{ url: "/images/favicon-32.png", sizes: "32x32", type: "image/png" }],
		apple: [{ url: "/images/apple-touch.png", sizes: "180x180" }],
	},
}

export const viewport: Viewport = {
	width: "device-width",
	initialScale: 1,
	viewportFit: "cover",
	themeColor: [
		{ media: "(prefers-color-scheme: light)", color: VIEWPORT_THEME_COLOR_LIGHT },
		{ media: "(prefers-color-scheme: dark)", color: VIEWPORT_THEME_COLOR_DARK },
	],
	colorScheme: "light",
}

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode
}>) {
	return (
		<html
			lang="en"
			className={`${poppins.variable} ${playfair.variable} ${greatVibes.variable}`}
			suppressHydrationWarning
		>
			<body className={`${geistMono.variable} bg-white antialiased`}>
				<SerwistRegistrationProvider>
					<AuthProvider>
						<QueryProvider>
							<ThemeProvider
								attribute="class"
								defaultTheme="light"
								forcedTheme="light"
								enableSystem={false}
								disableTransitionOnChange
							>
								<BreakpointIndicator />
								{children}
								<NetworkStatusIndicator />
								<Toaster richColors closeButton />
							</ThemeProvider>
						</QueryProvider>
					</AuthProvider>
				</SerwistRegistrationProvider>
			</body>
		</html>
	)
}
