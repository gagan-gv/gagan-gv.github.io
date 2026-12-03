import type {
	ExperienceEntry,
	NavigationItem,
	ProfileOverview,
	ProjectEntry,
	SkillGroup,
} from '@/types/portfolio'

export const navigationItems: NavigationItem[] = [
	{ sectionIdentifier: 'about', label: 'About' },
	{ sectionIdentifier: 'experience', label: 'Experience' },
	{ sectionIdentifier: 'projects', label: 'Projects' },
	{ sectionIdentifier: 'skills', label: 'Skills' },
]

export const profileOverview: ProfileOverview = {
	fullName: 'Gagan Chordia',
	headline: 'SDE 2 at Amazon',
	introduction:
		'I build backend software in Java and Spring Boot, automate workflows in Python, and shape clean web interfaces with Vue.js.',
	aboutParagraphs: [
		'I am a software engineer currently working as an SDE 2 at Amazon. Most of my time goes into writing reliable backend services in Java and Spring Boot, along with Python tools that take friction out of everyday engineering work.',
		'Earlier, I worked as an engineer at Swiggy and completed an internship at Amazon after finishing my degree at Vellore Institute of Technology. Outside of server code, I enjoy building calm, responsive web interfaces with Vue.js.',
	],
	education: {
		institutionName: 'Vellore Institute of Technology',
		degreeTitle: 'Bachelor of Technology',
		timeframe: 'Alumnus',
	},
	socialLinks: [
		{
			platformName: 'GitHub',
			destinationAddress: 'https://github.com/gagan-gv',
			iconName: 'github',
			opensInNewTab: true,
		},
		{
			platformName: 'LinkedIn',
			destinationAddress: 'https://in.linkedin.com/in/gagan-chordia',
			iconName: 'linkedin',
			opensInNewTab: true,
		},
	],
}

export const experienceEntries: ExperienceEntry[] = [
	{
		timeframe: 'Current',
		roleTitle: 'Software Development Engineer 2',
		companyName: 'Amazon',
		companyAddress: 'https://www.amazon.com',
		summary:
			'Designing and maintaining backend services in Java and Spring Boot, improving day-to-day system reliability, and collaborating closely across teams to ship dependable software.',
		technologies: ['Java', 'Spring Boot', 'Python'],
	},
	{
		timeframe: 'Previously',
		roleTitle: 'Software Development Engineer',
		companyName: 'Swiggy',
		companyAddress: 'https://www.swiggy.com',
		summary:
			'Built and supported production services and web features, working closely with product and engineering teammates to keep releases steady and straightforward.',
		technologies: ['Java', 'Spring Boot', 'Vue.js'],
	},
	{
		timeframe: 'Internship',
		roleTitle: 'Software Development Engineer Intern',
		companyName: 'Amazon',
		companyAddress: 'https://www.amazon.com',
		summary:
			'Contributed production code and automated tests during my internship, gaining hands-on experience with code reviews, operational ownership, and team workflows.',
		technologies: ['Java', 'Python'],
	},
]

export const projectEntries: ProjectEntry[] = [
	{
		title: 'Personal Portfolio',
		statusLabel: 'Live',
		summary:
			'This website, built from scratch with Vue 3 and TypeScript in a charcoal, earth brown, and burnt amber palette with clean component structure.',
		repositoryAddress: 'https://github.com/gagan-gv/gagan-gv.github.io',
		technologies: ['Vue.js', 'TypeScript'],
	},
	{
		title: 'Service Health Notebook',
		statusLabel: 'In Progress',
		summary:
			'A lightweight workspace pairing a Spring Boot service with a Vue.js interface to keep service checks, response timelines, and plain-English incident notes in one place.',
		repositoryAddress: 'https://github.com/gagan-gv',
		technologies: ['Java', 'Spring Boot', 'Vue.js'],
	},
	{
		title: 'Daily Workflow Runner',
		statusLabel: 'In Progress',
		summary:
			'A small Python command-line utility for turning repetitive local repository checks, log filtering, and environment setup into readable one-line commands.',
		repositoryAddress: 'https://github.com/gagan-gv',
		technologies: ['Python'],
	},
]

export const skillGroups: SkillGroup[] = [
	{
		groupTitle: 'Core Stack',
		items: ['Java', 'Spring Boot', 'Vue.js', 'Python'],
	},
	{
		groupTitle: 'Supporting Tools',
		items: ['TypeScript', 'Automated Testing', 'SQL', 'Git'],
	},
]
