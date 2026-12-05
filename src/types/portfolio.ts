export type SectionIdentifier = 'about' | 'experience' | 'projects'

export type SocialIconName = 'github' | 'linkedin' | 'mail'

export interface NavigationItem {
	sectionIdentifier: SectionIdentifier
	label: string
}

export interface SocialProfileLink {
	platformName: string
	destinationAddress: string
	iconName: SocialIconName
	opensInNewTab: boolean
}

export interface ExperienceEntry {
	timeframe: string
	roleTitle: string
	companyName: string
	summary: string
	technologies: string[]
}

export interface ProjectEntry {
	title: string
	statusLabel: string
	summary: string
	repositoryAddress: string
	technologies: string[]
}

export interface ProfileOverview {
	fullName: string
	headline: string
	introduction: string
	aboutParagraphs: string[]
	socialLinks: SocialProfileLink[]
}
