export type SectionIdentifier = 'about' | 'experience' | 'projects' | 'skills'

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
	companyAddress: string
	summary: string
	technologies: string[]
}

export interface EducationEntry {
	institutionName: string
	degreeTitle: string
	timeframe: string
}

export interface ProjectEntry {
	title: string
	statusLabel: string
	summary: string
	repositoryAddress: string
	technologies: string[]
}

export interface SkillGroup {
	groupTitle: string
	items: string[]
}

export interface ProfileOverview {
	fullName: string
	headline: string
	introduction: string
	aboutParagraphs: string[]
	education: EducationEntry
	socialLinks: SocialProfileLink[]
}
