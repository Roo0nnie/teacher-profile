export const JHS_SUBJECTS = [
	{
		grade: "Grade 7",
		subjects: [
			"Filipino",
			"English",
			"Mathematics",
			"Science",
			"Araling Panlipunan",
			"MAPEH",
			"Edukasyon sa Pagpapakatao",
			"TLE",
		],
	},
	{
		grade: "Grade 8",
		subjects: [
			"Filipino",
			"English",
			"Mathematics",
			"Science",
			"Araling Panlipunan",
			"MAPEH",
			"Edukasyon sa Pagpapakatao",
			"TLE",
		],
	},
	{
		grade: "Grade 9",
		subjects: [
			"Filipino",
			"English",
			"Mathematics",
			"Science",
			"Araling Panlipunan",
			"MAPEH",
			"Edukasyon sa Pagpapakatao",
			"TLE",
		],
	},
	{
		grade: "Grade 10",
		subjects: [
			"Filipino",
			"English",
			"Mathematics",
			"Science",
			"Araling Panlipunan",
			"MAPEH",
			"Edukasyon sa Pagpapakatao",
			"TLE",
		],
	},
]

export const SHS_STRANDS = [
	{
		id: "stem",
		name: "STEM",
		fullName: "Science, Technology, Engineering, and Mathematics",
		description:
			"Prepares learners for science and engineering pathways through advanced math, research, and laboratory work.",
		subjects: [
			"Pre-Calculus",
			"Basic Calculus",
			"General Physics",
			"General Chemistry",
			"General Biology",
			"Research / Capstone",
		],
	},
	{
		id: "abm",
		name: "ABM",
		fullName: "Accountancy, Business, and Management",
		description:
			"Builds entrepreneurship, accounting, and management foundations for business and economics careers.",
		subjects: [
			"Business Math",
			"Fundamentals of ABM",
			"Business Finance",
			"Principles of Marketing",
			"Applied Economics",
			"Business Enterprise Simulation",
		],
	},
	{
		id: "humss",
		name: "HUMSS",
		fullName: "Humanities and Social Sciences",
		description:
			"Develops communication, critical inquiry, and civic literacy for education, law, and social sciences.",
		subjects: [
			"Creative Writing",
			"Discipline & Ideas in Social Sciences",
			"Philippine Politics",
			"Community Engagement",
			"Creative Nonfiction",
			"Research in Daily Life",
		],
	},
	{
		id: "tvl",
		name: "TVL",
		fullName: "Technical-Vocational-Livelihood",
		description:
			"Offers competency-based tracks aligned with TESDA standards for immediate employability and further skills training.",
		subjects: [
			"Cookery",
			"ICT / CSS",
			"Electrical Installation",
			"Work Immersion",
			"Entrepreneurship",
			"Practical Research",
		],
	},
]

export const CURRICULUM_ROWS = [
	{
		level: "Junior High",
		focus: "Core academic foundation",
		hours: "DepEd-prescribed weekly loads",
		assessment: "Written works, performance tasks, quarterly exams",
	},
	{
		level: "Senior High – Academic",
		focus: "Strand specialization + core",
		hours: "Core, applied, and specialized subjects",
		assessment: "Performance tasks, research, quarterly exams",
	},
	{
		level: "Senior High – TVL",
		focus: "Competency-based skills",
		hours: "Workshop-heavy schedule",
		assessment: "Skills demos, portfolios, immersion evaluation",
	},
]

export const SCHOOL_CALENDAR = [
	{ period: "June 2026", item: "Opening of classes and learner orientation" },
	{ period: "August 2026", item: "Buwan ng Wika and first formative checkpoints" },
	{ period: "September 2026", item: "First quarter examinations and intramurals" },
	{ period: "October 2026", item: "Card distribution / Parent-Teacher Conference" },
	{ period: "December 2026", item: "Christmas program and semester break" },
	{ period: "March 2027", item: "Final examinations and recognition rites" },
]

export const GRADING_SYSTEM = [
	{ component: "Written Works", weight: "25–40%" },
	{ component: "Performance Tasks", weight: "40–50%" },
	{ component: "Quarterly Assessment", weight: "20–30%" },
	{ component: "Transmuted Grade", weight: "DepEd grade scale 60–100" },
]

export const ACADEMIC_FAQS = [
	{
		q: "What strands are offered in Senior High School?",
		a: "Aurevia NHS offers STEM, ABM, HUMSS, and TVL tracks for School Year 2026–2027.",
	},
	{
		q: "How are learners promoted to the next grade level?",
		a: "Promotion follows DepEd guidelines based on final grades, attendance, and completion of required learning competencies.",
	},
	{
		q: "Is there a remediation program?",
		a: "Yes. Advisers and subject teachers conduct intervention sessions for learners needing academic support after each quarter.",
	},
	{
		q: "Can Grade 10 learners shift strands in Grade 11?",
		a: "Strand placement considers learner preference, grades, and available slots. Guidance counselors assist during enrollment.",
	},
	{
		q: "Are there honors criteria?",
		a: "Academic excellence awards follow DepEd Order on honors: With Honors, With High Honors, and With Highest Honors.",
	},
]
