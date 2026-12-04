export type AnnouncementCategory = "Academic" | "Events" | "Admin" | "Sports"

export type Announcement = {
	id: string
	title: string
	date: string
	category: AnnouncementCategory
	excerpt: string
	body: string
	image: string
}

export const ANNOUNCEMENT_CATEGORIES: Array<"All" | AnnouncementCategory> = [
	"All",
	"Academic",
	"Events",
	"Admin",
	"Sports",
]

export const ANNOUNCEMENTS: Announcement[] = [
	{
		id: "ann-1",
		title: "Enrollment for SY 2026–2027 Now Open",
		date: "2026-05-05",
		category: "Admin",
		excerpt:
			"Online pre-registration and walk-in enrollment schedules are now available for incoming Grades 7 and 11.",
		body: "Parents and guardians may begin online pre-registration through the school enrollment desk. Bring PSA birth certificate, report card, and two 1x1 photos. Walk-in windows are open Monday to Friday, 8:00 AM to 4:00 PM.",
		image: "/images/announcement-1.jpg",
	},
	{
		id: "ann-2",
		title: "Brigada Eskwela Week: May 19–23",
		date: "2026-05-12",
		category: "Events",
		excerpt:
			"Join our community clean-up, classroom readiness, and volunteer drives before classes open.",
		body: "All stakeholders are encouraged to participate in Brigada Eskwela. Bring cleaning materials if available. Certificates of appreciation will be given to partner organizations and parent volunteers.",
		image: "/images/announcement-2.jpg",
	},
	{
		id: "ann-3",
		title: "First Quarter Examinations Schedule Released",
		date: "2026-08-18",
		category: "Academic",
		excerpt: "JHS and SHS first quarter exams will be administered from September 22–25, 2026.",
		body: "Examinees must bring their school ID and black ballpen. Make-up exams require an excuse letter endorsed by the adviser and approved by the grade-level coordinator.",
		image: "/images/announcement-3.jpg",
	},
	{
		id: "ann-4",
		title: "Intramurals 2026 Team Registration",
		date: "2026-09-02",
		category: "Sports",
		excerpt:
			"House captains may submit official rosters for basketball, volleyball, and athletics.",
		body: "Registration forms are available at the Sports Office. Medical certificates are required for all athletes. Opening parade is scheduled for September 16 at the covered court.",
		image: "/images/announcement-4.jpg",
	},
	{
		id: "ann-5",
		title: "Parent-Teacher Conference, First Quarter",
		date: "2026-10-03",
		category: "Admin",
		excerpt: "Homeroom advisers will release card distribution and PTC schedules by grade level.",
		body: "Parents are requested to arrive on time and bring a valid ID. Online slots are limited; priority is given to learners needing academic interventions.",
		image: "/images/announcement-5.jpg",
	},
	{
		id: "ann-6",
		title: "National Science Club Month Kick-off",
		date: "2026-09-08",
		category: "Academic",
		excerpt: "STEM exhibits, quiz bees, and innovation booths open at the Science Garden.",
		body: "All science clubs will showcase projects aligned with this year’s theme on climate resilience. Visitors from partner elementary schools are welcome with prior coordination.",
		image: "/images/announcement-6.jpg",
	},
	{
		id: "ann-7",
		title: "Buwan ng Wika Culminating Program",
		date: "2026-08-28",
		category: "Events",
		excerpt: "Celebrate Filipino language and culture through performances and literary contests.",
		body: "Contest categories include sabayang pagbigkas, balagtasan, and poster-making. Final performances will be held at the school auditorium on August 29.",
		image: "/images/announcement-7.jpg",
	},
	{
		id: "ann-8",
		title: "Campus Safety and ID Policy Reminder",
		date: "2026-06-10",
		category: "Admin",
		excerpt: "Wearing the official school ID is required upon entry and during class hours.",
		body: "Lost IDs must be reported to the Guidance Office within 24 hours. Temporary passes are valid for three school days only.",
		image: "/images/announcement-8.jpg",
	},
	{
		id: "ann-9",
		title: "Basketball Boys Advance to District Finals",
		date: "2026-11-14",
		category: "Sports",
		excerpt:
			"The Aurevia Blue Torch defeated neighboring schools to reach the district championship.",
		body: "The finals tip-off is on November 22. Students are encouraged to cheer responsibly and follow the sports contingency guidelines of the Athletics Unit.",
		image: "/images/announcement-9.jpg",
	},
	{
		id: "ann-10",
		title: "SHS Work Immersion Orientation",
		date: "2026-11-05",
		category: "Academic",
		excerpt: "Grade 12 learners and parents must attend the immersion briefing on November 12.",
		body: "Partner industries include local LGUs, cooperatives, clinics, and ICT firms. Parental consent forms and waivers will be distributed after the orientation.",
		image: "/images/announcement-10.jpg",
	},
	{
		id: "ann-11",
		title: "Christmas Cantata Auditions",
		date: "2026-11-20",
		category: "Events",
		excerpt: "Choir and theater clubs invite performers for the December campus cantata.",
		body: "Auditions will be held at the Music Room after class. Bring a short prepared piece and a recommendation from your club adviser if available.",
		image: "/images/announcement-11.jpg",
	},
	{
		id: "ann-12",
		title: "ALS Accreditation and Equivalency Testing Advisory",
		date: "2026-07-15",
		category: "Admin",
		excerpt: "ALS learners scheduled for A&E testing should confirm their room assignments.",
		body: "Testing begins at 7:30 AM sharp. Only registered examinees with valid admission slips will be allowed inside the testing rooms.",
		image: "/images/announcement-12.jpg",
	},
]
