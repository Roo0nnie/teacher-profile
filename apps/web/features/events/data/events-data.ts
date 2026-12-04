export type SchoolEvent = {
	id: string
	title: string
	date: string
	endDate?: string
	time: string
	location: string
	description: string
	monthKey: string
}

export const SCHOOL_EVENTS: SchoolEvent[] = [
	{
		id: "ev-1",
		title: "Opening of Classes SY 2026–2027",
		date: "2026-06-15",
		time: "7:00 AM",
		location: "School Grounds",
		description: "Flag ceremony and orientation for all grade levels.",
		monthKey: "2026-06",
	},
	{
		id: "ev-2",
		title: "General PTA Assembly",
		date: "2026-06-27",
		time: "8:00 AM – 12:00 NN",
		location: "Auditorium",
		description: "Election of PTA officers and presentation of school priorities.",
		monthKey: "2026-06",
	},
	{
		id: "ev-3",
		title: "Nutrition Month Culminating Activity",
		date: "2026-07-25",
		time: "1:00 PM – 4:00 PM",
		location: "Covered Court",
		description: "Healthy food fair and learner cooking demo.",
		monthKey: "2026-07",
	},
	{
		id: "ev-4",
		title: "Buwan ng Wika Opening Program",
		date: "2026-08-04",
		time: "8:00 AM",
		location: "Flagpole Area",
		description: "Kick-off parade and literary arts exhibit.",
		monthKey: "2026-08",
	},
	{
		id: "ev-5",
		title: "First Quarter Examinations",
		date: "2026-09-22",
		endDate: "2026-09-25",
		time: "Whole day",
		location: "Respective Classrooms",
		description: "Summative assessments for JHS and SHS.",
		monthKey: "2026-09",
	},
	{
		id: "ev-6",
		title: "Intramurals Opening Parade",
		date: "2026-09-16",
		time: "7:30 AM",
		location: "Oval Track",
		description: "House presentations and oath of sportsmanship.",
		monthKey: "2026-09",
	},
	{
		id: "ev-7",
		title: "Teachers’ Day Celebration",
		date: "2026-10-05",
		time: "1:00 PM",
		location: "Auditorium",
		description: "Student-led tribute program for faculty and staff.",
		monthKey: "2026-10",
	},
	{
		id: "ev-8",
		title: "Campus Career Fair",
		date: "2026-10-17",
		time: "8:00 AM – 3:00 PM",
		location: "Gym & Science Garden",
		description: "College booths, TESDA pathways, and industry talks for Grade 10–12.",
		monthKey: "2026-10",
	},
	{
		id: "ev-9",
		title: "National Reading Month Story Fest",
		date: "2026-11-14",
		time: "9:00 AM",
		location: "Library Hub",
		description: "Storytelling sessions and book exchange for junior high learners.",
		monthKey: "2026-11",
	},
	{
		id: "ev-10",
		title: "Foundation Day",
		date: "2026-11-28",
		time: "Whole day",
		location: "Campus-wide",
		description: "Alumni homecoming, exhibits, and evening cultural show.",
		monthKey: "2026-11",
	},
	{
		id: "ev-11",
		title: "Christmas Cantata Night",
		date: "2026-12-12",
		time: "5:00 PM",
		location: "Auditorium",
		description: "Choir, dance, and theater culminating performance.",
		monthKey: "2026-12",
	},
	{
		id: "ev-12",
		title: "Recognition Day",
		date: "2027-03-27",
		time: "8:00 AM",
		location: "Covered Court",
		description: "Academic excellence and leadership awards for SY 2026–2027.",
		monthKey: "2027-03",
	},
]
