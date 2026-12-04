export type SearchEntry = {
	id: string
	title: string
	description: string
	href: string
	category: "Page" | "Announcement" | "Event" | "Academic" | "Student Life"
}

export const SEARCH_INDEX: SearchEntry[] = [
	{
		id: "p-home",
		title: "Home",
		description: "Welcome to Aurevia National High School",
		href: "/",
		category: "Page",
	},
	{
		id: "p-about",
		title: "About Us",
		description: "History, mission, vision, officials, and facilities",
		href: "/about",
		category: "Page",
	},
	{
		id: "p-academics",
		title: "Academics",
		description: "JHS subjects, SHS strands, grading, and school calendar",
		href: "/academics",
		category: "Page",
	},
	{
		id: "p-students",
		title: "Students",
		description: "Clubs, SSG, honor roll, and enrollment steps",
		href: "/students",
		category: "Page",
	},
	{
		id: "p-announcements",
		title: "Announcements",
		description: "Latest school notices and advisories",
		href: "/announcements",
		category: "Page",
	},
	{
		id: "p-events",
		title: "Events",
		description: "School calendar of activities and celebrations",
		href: "/events",
		category: "Page",
	},
	{
		id: "p-contact",
		title: "Contact Us",
		description: "Office hours, map, and inquiry form",
		href: "/contact",
		category: "Page",
	},
	{
		id: "a-enrollment",
		title: "Enrollment for SY 2026–2027 Now Open",
		description: "Online pre-registration and walk-in schedules",
		href: "/announcements",
		category: "Announcement",
	},
	{
		id: "a-brigada",
		title: "Brigada Eskwela Week",
		description: "Community clean-up and classroom readiness",
		href: "/announcements",
		category: "Announcement",
	},
	{
		id: "e-intramurals",
		title: "Intramurals 2026",
		description: "Campus-wide sports tournament",
		href: "/events",
		category: "Event",
	},
	{
		id: "ac-stem",
		title: "STEM Strand",
		description: "Science, Technology, Engineering, and Mathematics",
		href: "/academics",
		category: "Academic",
	},
	{
		id: "ac-abm",
		title: "ABM Strand",
		description: "Accountancy, Business, and Management",
		href: "/academics",
		category: "Academic",
	},
	{
		id: "s-ssg",
		title: "Supreme Student Government",
		description: "Student leaders and campus programs",
		href: "/students",
		category: "Student Life",
	},
	{
		id: "s-clubs",
		title: "Student Clubs and Organizations",
		description: "Arts, STEM, journalism, and service clubs",
		href: "/students",
		category: "Student Life",
	},
]
