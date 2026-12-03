<script setup lang="ts">
import type { EducationEntry } from '@/types/portfolio'

defineProps<{
	paragraphs: string[]
	education: EducationEntry
}>()
</script>

<template>
	<section id="about" class="about-section" aria-label="About me">
		<h2 class="section-heading-mobile">About</h2>

		<div class="about-copy">
			<p v-for="paragraphText in paragraphs" :key="paragraphText" class="about-paragraph">
				{{ paragraphText }}
			</p>
		</div>

		<div class="education-note">
			<span class="education-label">Education</span>
			<span class="education-details">
				{{ education.degreeTitle }}, {{ education.institutionName }}
			</span>
		</div>
	</section>
</template>

<style scoped>
.about-section {
	scroll-margin-top: 88px;
}

.about-copy {
	display: flex;
	flex-direction: column;
	gap: 18px;
}

.about-paragraph {
	font-size: 1rem;
	line-height: 1.75;
	color: var(--color-text-secondary);
}

.education-note {
	margin-top: 24px;
	display: flex;
	flex-wrap: wrap;
	align-items: baseline;
	gap: 8px 14px;
	padding: 14px 16px;
	border-radius: 8px;
	border: 1px solid rgba(108, 86, 54, 0.3);
	background-color: var(--color-surface-elevated);
}

.education-label {
	font-family: var(--font-family-mono);
	font-size: 0.75rem;
	letter-spacing: 0.08em;
	text-transform: uppercase;
	color: var(--color-accent-burnt-amber);
}

.education-details {
	font-size: 0.94rem;
	color: var(--color-text-primary);
}
</style>
