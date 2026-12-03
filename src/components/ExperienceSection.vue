<script setup lang="ts">
import ExternalArrowIcon from '@/components/ExternalArrowIcon.vue'
import type { ExperienceEntry } from '@/types/portfolio'

defineProps<{
	experienceEntries: ExperienceEntry[]
}>()
</script>

<template>
	<section id="experience" class="experience-section" aria-label="Work experience">
		<h2 class="section-heading-mobile">Experience</h2>

		<ol class="experience-list">
			<li
				v-for="experienceItem in experienceEntries"
				:key="`${experienceItem.companyName}-${experienceItem.roleTitle}`"
				class="experience-item"
			>
				<a
					:href="experienceItem.companyAddress"
					target="_blank"
					rel="noopener noreferrer"
					class="experience-card"
				>
					<div class="experience-timeframe">{{ experienceItem.timeframe }}</div>

					<div class="experience-body">
						<h3 class="experience-heading">
							<span>{{ experienceItem.roleTitle }}</span>
							<span class="company-separator" aria-hidden="true">·</span>
							<span class="company-name">
								{{ experienceItem.companyName }}
								<ExternalArrowIcon class="company-arrow" />
							</span>
						</h3>

						<p class="experience-summary">{{ experienceItem.summary }}</p>

						<ul class="technology-list" aria-label="Technologies used">
							<li
								v-for="technologyName in experienceItem.technologies"
								:key="technologyName"
								class="technology-pill"
							>
								{{ technologyName }}
							</li>
						</ul>
					</div>
				</a>
			</li>
		</ol>
	</section>
</template>

<style scoped>
.experience-section {
	scroll-margin-top: 88px;
}

.experience-list {
	display: flex;
	flex-direction: column;
	gap: 16px;
}

.experience-card {
	display: grid;
	grid-template-columns: 1fr;
	gap: 8px;
	padding: 20px;
	border-radius: 10px;
	border: 1px solid transparent;
	transition:
		background-color var(--transition-standard),
		border-color var(--transition-standard),
		opacity var(--transition-standard);
}

.experience-list:hover .experience-card {
	opacity: 0.56;
}

.experience-list .experience-card:hover {
	opacity: 1;
	background-color: var(--color-surface-elevated);
	border-color: var(--color-accent-earth-brown-border);
}

.experience-timeframe {
	padding-top: 3px;
	font-family: var(--font-family-mono);
	font-size: 0.78rem;
	letter-spacing: 0.06em;
	text-transform: uppercase;
	color: var(--color-text-muted);
}

.experience-heading {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	gap: 6px;
	font-size: 1.04rem;
	font-weight: 600;
	line-height: 1.4;
	color: var(--color-text-primary);
	transition: color var(--transition-standard);
}

.experience-card:hover .experience-heading {
	color: var(--color-accent-burnt-amber);
}

.company-separator {
	color: var(--color-accent-earth-brown);
}

.company-name {
	display: inline-flex;
	align-items: center;
	gap: 4px;
}

.experience-card:hover .company-arrow {
	transform: translate(3px, -3px);
}

.experience-summary {
	margin-top: 10px;
	font-size: 0.94rem;
	line-height: 1.65;
	color: var(--color-text-secondary);
}

.technology-list {
	margin-top: 14px;
	display: flex;
	flex-wrap: wrap;
	gap: 8px;
}

.technology-pill {
	padding: 4px 11px;
	border-radius: 999px;
	background-color: var(--color-accent-burnt-amber-soft);
	border: 1px solid rgba(185, 157, 115, 0.2);
	font-family: var(--font-family-mono);
	font-size: 0.75rem;
	color: var(--color-accent-burnt-amber);
}

@media (min-width: 640px) {
	.experience-card {
		grid-template-columns: 128px 1fr;
		gap: 20px;
	}
}
</style>
