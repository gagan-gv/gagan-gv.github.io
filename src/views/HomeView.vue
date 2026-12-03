<script setup lang="ts">
import AboutSection from '@/components/AboutSection.vue'
import ExperienceSection from '@/components/ExperienceSection.vue'
import NavigationSidebar from '@/components/NavigationSidebar.vue'
import ProjectsSection from '@/components/ProjectsSection.vue'
import SiteFooter from '@/components/SiteFooter.vue'
import SkillsSection from '@/components/SkillsSection.vue'
import { useActiveSection } from '@/composables/useActiveSection'
import { usePointerGlow } from '@/composables/usePointerGlow'
import {
	experienceEntries,
	navigationItems,
	profileOverview,
	projectEntries,
	skillGroups,
} from '@/data/portfolioContent'

const sectionIdentifiers = navigationItems.map((navigationItem) => navigationItem.sectionIdentifier)

const { activeSection, scrollToSection } = useActiveSection(sectionIdentifiers)
const { spotlightStyle } = usePointerGlow()
</script>

<template>
	<div class="portfolio-shell">
		<div class="pointer-spotlight" :style="spotlightStyle" aria-hidden="true"></div>

		<a href="#main-content" class="skip-to-content-link">Skip to content</a>

		<div class="portfolio-layout">
			<NavigationSidebar
				:profile-overview="profileOverview"
				:navigation-items="navigationItems"
				:active-section="activeSection"
				@select-section="scrollToSection"
			/>

			<main id="main-content" class="content-column">
				<AboutSection
					:paragraphs="profileOverview.aboutParagraphs"
					:education="profileOverview.education"
				/>
				<ExperienceSection :experience-entries="experienceEntries" />
				<ProjectsSection :project-entries="projectEntries" />
				<SkillsSection :skill-groups="skillGroups" />
				<SiteFooter />
			</main>
		</div>
	</div>
</template>

<style scoped>
.portfolio-shell {
	position: relative;
	min-height: 100vh;
}

.pointer-spotlight {
	position: fixed;
	inset: 0;
	z-index: 0;
	pointer-events: none;
	transition: background 120ms ease-out;
}

.portfolio-layout {
	position: relative;
	z-index: 1;
	margin: 0 auto;
	max-width: var(--layout-max-width);
	padding: 48px 24px 64px;
	display: grid;
	grid-template-columns: 1fr;
	gap: 56px;
}

.content-column {
	display: flex;
	flex-direction: column;
	gap: 72px;
}

@media (min-width: 1024px) {
	.portfolio-layout {
		padding: 0 48px;
		grid-template-columns: minmax(320px, 42%) 1fr;
		gap: 64px;
	}

	.content-column {
		padding: 88px 0 96px;
		gap: 96px;
	}
}
</style>
