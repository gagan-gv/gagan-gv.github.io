<script setup lang="ts">
import type { SkillGroup } from '@/types/portfolio'

defineProps<{
	skillGroups: SkillGroup[]
}>()
</script>

<template>
	<section id="skills" class="skills-section" aria-label="Skills">
		<h2 class="section-heading-mobile">Skills</h2>

		<div class="skills-groups">
			<div
				v-for="skillGroup in skillGroups"
				:key="skillGroup.groupTitle"
				class="skill-group-card"
			>
				<h3 class="skill-group-title">{{ skillGroup.groupTitle }}</h3>

				<ul class="skill-items-list">
					<li
						v-for="skillName in skillGroup.items"
						:key="skillName"
						class="skill-item"
						:class="{ 'skill-item-primary': skillGroup.groupTitle === 'Core Stack' }"
					>
						{{ skillName }}
					</li>
				</ul>
			</div>
		</div>
	</section>
</template>

<style scoped>
.skills-section {
	scroll-margin-top: 88px;
}

.skills-groups {
	display: grid;
	grid-template-columns: 1fr;
	gap: 16px;
}

.skill-group-card {
	padding: 20px;
	border-radius: 10px;
	border: 1px solid rgba(108, 86, 54, 0.3);
	background-color: var(--color-surface-elevated);
}

.skill-group-title {
	font-family: var(--font-family-mono);
	font-size: 0.76rem;
	font-weight: 500;
	letter-spacing: 0.1em;
	text-transform: uppercase;
	color: var(--color-accent-burnt-amber);
}

.skill-items-list {
	margin-top: 14px;
	display: flex;
	flex-wrap: wrap;
	gap: 10px;
}

.skill-item {
	padding: 7px 14px;
	border-radius: 8px;
	border: 1px solid rgba(108, 86, 54, 0.35);
	background-color: var(--color-background-charcoal);
	font-size: 0.92rem;
	color: var(--color-text-secondary);
}

.skill-item-primary {
	border-color: rgba(185, 157, 115, 0.35);
	color: var(--color-text-primary);
	font-weight: 500;
}

@media (min-width: 640px) {
	.skills-groups {
		grid-template-columns: repeat(2, 1fr);
	}
}
</style>
