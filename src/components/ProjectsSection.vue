<script setup lang="ts">
import ExternalArrowIcon from '@/components/ExternalArrowIcon.vue'
import type { ProjectEntry } from '@/types/portfolio'

defineProps<{
	projectEntries: ProjectEntry[]
}>()
</script>

<template>
	<section id="projects" class="projects-section" aria-label="Selected projects">
		<h2 class="section-heading-mobile">Projects</h2>

		<ul class="projects-list">
			<li v-for="projectItem in projectEntries" :key="projectItem.title">
				<a
					:href="projectItem.repositoryAddress"
					target="_blank"
					rel="noopener noreferrer"
					class="project-card"
				>
					<div class="project-header">
						<h3 class="project-title">
							<span>{{ projectItem.title }}</span>
							<ExternalArrowIcon class="project-arrow" />
						</h3>
						<span
							class="project-status"
							:class="{
								'project-status-live': projectItem.statusLabel === 'Live',
							}"
						>
							{{ projectItem.statusLabel }}
						</span>
					</div>

					<p class="project-summary">{{ projectItem.summary }}</p>

					<ul
						v-if="projectItem.technologies.length > 0"
						class="technology-list"
						aria-label="Project stack"
					>
						<li
							v-for="technologyName in projectItem.technologies"
							:key="technologyName"
							class="technology-pill"
						>
							{{ technologyName }}
						</li>
					</ul>
				</a>
			</li>
		</ul>
	</section>
</template>

<style scoped>
.projects-section {
	scroll-margin-top: 88px;
}

.projects-list {
	display: flex;
	flex-direction: column;
	gap: 16px;
}

.project-card {
	display: block;
	padding: 20px;
	border-radius: 10px;
	border: 1px solid rgba(108, 86, 54, 0.24);
	background-color: rgba(18, 17, 13, 0.55);
	transition:
		background-color var(--transition-standard),
		border-color var(--transition-standard),
		opacity var(--transition-standard);
}

.projects-list:hover .project-card {
	opacity: 0.56;
}

.projects-list .project-card:hover {
	opacity: 1;
	background-color: var(--color-surface-elevated);
	border-color: var(--color-accent-earth-brown-border);
}

.project-header {
	display: flex;
	flex-wrap: wrap;
	align-items: center;
	justify-content: space-between;
	gap: 10px;
}

.project-title {
	display: inline-flex;
	align-items: center;
	gap: 6px;
	font-size: 1.04rem;
	font-weight: 600;
	color: var(--color-text-primary);
	transition: color var(--transition-standard);
}

.project-card:hover .project-title {
	color: var(--color-accent-burnt-amber);
}

.project-card:hover .project-arrow {
	transform: translate(3px, -3px);
}

.project-status {
	padding: 3px 10px;
	border-radius: 999px;
	background-color: var(--color-accent-earth-brown-soft);
	border: 1px solid var(--color-accent-earth-brown-border);
	font-family: var(--font-family-mono);
	font-size: 0.72rem;
	color: var(--color-text-secondary);
}

.project-status-live {
	background-color: var(--color-accent-burnt-amber-soft);
	border-color: rgba(185, 157, 115, 0.35);
	color: var(--color-accent-burnt-amber);
}

.project-summary {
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
</style>
