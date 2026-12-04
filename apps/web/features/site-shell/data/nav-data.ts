export type NavItem = {
	href: "/" | "/about" | "/academics" | "/students" | "/announcements" | "/events" | "/contact"
	label: string
	shortLabel?: string
}

export const PRIMARY_NAV: NavItem[] = [
	{ href: "/", label: "Home" },
	{ href: "/about", label: "About Us" },
	{ href: "/academics", label: "Academics" },
	{ href: "/students", label: "Students" },
	{ href: "/announcements", label: "Announcements" },
	{ href: "/contact", label: "Contact Us" },
]

export type ShortcutItem = {
	href: NavItem["href"]
	label: string
	icon: "book" | "grad" | "people" | "megaphone" | "calendar" | "mail"
}

export const SHORTCUTS: ShortcutItem[] = [
	{ href: "/about", label: "Our School", icon: "book" },
	{ href: "/academics", label: "Academics", icon: "grad" },
	{ href: "/students", label: "Students", icon: "people" },
	{ href: "/announcements", label: "Announcements", icon: "megaphone" },
	{ href: "/events", label: "Events", icon: "calendar" },
	{ href: "/contact", label: "Contact Us", icon: "mail" },
]

export const FOOTER_QUICK_LINKS: NavItem[] = [
	{ href: "/about", label: "About Us" },
	{ href: "/academics", label: "Academics" },
	{ href: "/students", label: "Students" },
	{ href: "/announcements", label: "Announcements" },
	{ href: "/events", label: "Events" },
	{ href: "/contact", label: "Contact Us" },
]
