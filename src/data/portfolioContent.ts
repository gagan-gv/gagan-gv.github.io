import type {
	ExperienceEntry,
	NavigationItem,
	ProfileOverview,
	ProjectEntry,
} from '@/types/portfolio'

export const navigationItems: NavigationItem[] = [
	{ sectionIdentifier: 'about', label: 'About' },
	{ sectionIdentifier: 'experience', label: 'Experience' },
	{ sectionIdentifier: 'projects', label: 'Projects' },
]

export const profileOverview: ProfileOverview = {
	fullName: 'Gagan Chordia',
	headline: 'SDE 2 at Amazon',
	introduction:
		'I build backend software in Java and Spring Boot and shape clean web interfaces with Vue.js.',
	aboutParagraphs: [
		'I am a software engineer currently working as an SDE 2 at Amazon. Most of my time goes into writing reliable backend services in Java and Spring Boot, along with Python tools that take friction out of everyday engineering work.',
		'Earlier, I worked as an engineer at Swiggy and completed an internship at Amazon after finishing my degree at Vellore Institute of Technology. Outside of server code, I enjoy building calm, responsive web interfaces with Vue.js.',
	],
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
		{
			platformName: 'Email',
			destinationAddress: 'mailto:gaganchordia@proton.me',
			iconName: 'mail',
			opensInNewTab: true,
		},
	],
}

export const experienceEntries: ExperienceEntry[] = [
	{
		timeframe: 'July 2026 - Present',
		roleTitle: 'Software Development Engineer 2',
		companyName: 'Amazon',
		summary:
			'Moved services from the AWS Ireland region to Spain, helping cut hosting costs by 48%. Also lowered error rates in pricing systems by fixing processing failures and tracking down thread safety bugs in rule engines that were sending out wrong price updates.',
		technologies: ['Java', 'Python', 'AWS'],
	},
	{
		timeframe: 'Nov 2024 - Jun 2026',
		roleTitle: 'Software Development Engineer 1',
		companyName: 'Amazon',
		summary:
			'Built pricing audit systems with both automated workflows and manual review flows for retail prices, third-party seller prices, and seller escalations. Contributed to both the review lifecycle and the audit workbench.',
		technologies: ['Java', 'React.js', 'AWS'],
	},
	{
		timeframe: 'Jan - Oct 2024',
		roleTitle: 'Associate Software Development Engineer',
		companyName: 'Swiggy',
		summary:
			'Worked on the delivery experience for the Genie app, testing new user flows and making customer support smoother to use. Also helped connect Genie with partners like Rapido and Pincode.',
		technologies: ['Java', 'Spring Boot', 'Go', 'gRPC'],
	},
	{
		timeframe: 'Jan - Jun 2023',
		roleTitle: 'Software Development Engineer Intern',
		companyName: 'Amazon',
		summary:
			'Built a reusable CDK setup that automated how internal teams deploy AI models, so teams did not have to wire up releases from scratch. Also worked on bringing Alexa skills into the Amazon iOS app for users worldwide.',
		technologies: ['Typescript', 'AWS CDK', 'Objective-C'],
	},
]

export const projectEntries: ProjectEntry[] = [
	{
		title: 'OpenNotch',
		statusLabel: 'Live',
		summary:
			'A native Linux desktop notch overlay built with Rust and GTK4. It rests at the top of the screen as a compact pill and expands on hover into a shelf with media controls, clipboard history, a file drop tray, notes, and a focus timer.',
		repositoryAddress: 'https://gagan-gv.github.io/opennotch',
		technologies: ['Rust', 'GTK4', 'Linux'],
	},
	{
		title: 'Mail Flock',
		statusLabel: 'Open Source',
		summary:
			'A cold mailing web app built with Spring Boot and Vue 3. Includes email verification, reusable message templates, subscriber lists, and bulk mail sending without paid third-party tools.',
		repositoryAddress: 'https://github.com/gagan-gv/mail-flock',
		technologies: ['Java', 'Spring Boot', 'Vue.js'],
	},
	{
		title: '.conf',
		statusLabel: 'Open Source',
		summary:
			'An open-source configuration store that keeps app settings outside the codebase, built as an alternative to tools like HashiCorp Consul and etcd. Teams can change settings while apps are running without needing a new deploy.',
		repositoryAddress: 'https://github.com/gagan-gv/dot-conf',
		technologies: ['Go', 'gRPC'],
	},
]
