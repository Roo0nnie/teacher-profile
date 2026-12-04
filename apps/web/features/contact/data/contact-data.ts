import {
	SCHOOL_ADDRESS,
	SCHOOL_EMAIL,
	SCHOOL_OFFICE_HOURS,
	SCHOOL_PHONE,
} from "@/core/lib/app-config"

export const CONTACT_CARDS = [
	{
		title: "Registrar",
		detail: "Transcripts, enrollment records, and certifications",
		value: SCHOOL_EMAIL,
	},
	{
		title: "Main Office",
		detail: SCHOOL_ADDRESS,
		value: SCHOOL_PHONE,
	},
	{
		title: "Office Hours",
		detail: "Walk-in transactions and parent consultations",
		value: SCHOOL_OFFICE_HOURS,
	},
]

export const CONTACT_SUBJECTS = [
	"General inquiry",
	"Enrollment",
	"Academics",
	"Student affairs",
	"Facilities / partnerships",
] as const
