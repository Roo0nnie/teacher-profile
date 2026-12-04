export type HeroSlide = {
	id: string
	image: string
	alt: string
	eyebrow: string
	title: string
	subtitle: string
}

export const HERO_SLIDES: HeroSlide[] = [
	{
		id: "slide-1",
		image: "/images/hero-slide-1.jpg",
		alt: "Aurevia National High School main building with the Philippine flag",
		eyebrow: "Welcome, Aurevians",
		title: "AUREVIA",
		subtitle: "NATIONAL HIGH SCHOOL",
	},
	{
		id: "slide-2",
		image: "/images/hero-slide-2.jpg",
		alt: "Campus facade under clear blue skies",
		eyebrow: "School Year 2026–2027",
		title: "AUREVIA",
		subtitle: "NATIONAL HIGH SCHOOL",
	},
	{
		id: "slide-3",
		image: "/images/hero-slide-3.jpg",
		alt: "Main academic building and campus grounds",
		eyebrow: "DepEd K to 12 Ready",
		title: "AUREVIA",
		subtitle: "NATIONAL HIGH SCHOOL",
	},
]

export type StatItem = {
	id: string
	label: string
	value: number
	suffix?: string
}

export const HOME_STATS: StatItem[] = [
	{ id: "learners", label: "Learners", value: 3240, suffix: "+" },
	{ id: "teachers", label: "Teachers & Staff", value: 148 },
	{ id: "clubs", label: "Clubs & Orgs", value: 26 },
	{ id: "years", label: "Years of Service", value: 42 },
]

export const WELCOME_MESSAGE = {
	title: "A Warm Welcome to Our School Community",
	body: "Aurevia National High School is committed to providing quality basic education grounded in Filipino values, critical thinking, and community service. Whether you are a learner, parent, alumni, or partner, we invite you to grow with us this School Year 2026–2027.",
}

export const GALLERY_STRIP = [
	{
		id: "gallery-1",
		src: "/images/campus-gallery-1.jpg",
		alt: "Aurevia NHS main academic building exterior",
	},
	{
		id: "gallery-2",
		src: "/images/campus-gallery-2.jpg",
		alt: "School front entrance and driveway",
	},
	{
		id: "gallery-3",
		src: "/images/campus-gallery-3.jpg",
		alt: "Covered court and campus buildings",
	},
	{
		id: "gallery-4",
		src: "/images/campus-gallery-4.jpg",
		alt: "Side view of the academic building with flagpole",
	},
	{
		id: "gallery-5",
		src: "/images/campus-gallery-5.jpg",
		alt: "Campus courtyard surrounded by school buildings",
	},
	{
		id: "gallery-6",
		src: "/images/campus-gallery-6.jpg",
		alt: "Interior corridor of the academic building",
	},
	{
		id: "gallery-7",
		src: "/images/campus-gallery-7.jpg",
		alt: "Science building exterior and school garden",
	},
	{
		id: "gallery-8",
		src: "/images/campus-gallery-8.jpg",
		alt: "Campus grounds with main building and Philippine flag",
	},
]
