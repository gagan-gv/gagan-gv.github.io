<script setup lang="ts">
import BrandLogo from '@/components/BrandLogo.vue'
import SocialIcon from '@/components/SocialIcon.vue'
import type { NavigationItem, ProfileOverview, SectionIdentifier } from '@/types/portfolio'

defineProps<{
	profileOverview: ProfileOverview
	navigationItems: NavigationItem[]
	activeSection: SectionIdentifier
}>()

const emit = defineEmits<{
	selectSection: [sectionIdentifier: SectionIdentifier]
}>()
</script>

<template>
	<header class="sidebar-container">
		<div class="sidebar-top-content">
			<a
				href="#"
				class="brand-mark-link"
				aria-label="Back to top"
				@click.prevent="emit('selectSection', 'about')"
			>
				<BrandLogo :pixel-size="40" />
			</a>
			<h1 class="profile-name">
				<a href="#about" @click.prevent="emit('selectSection', 'about')">
					{{ profileOverview.fullName }}
				</a>
			</h1>
			<p class="profile-headline">{{ profileOverview.headline }}</p>
			<p class="profile-introduction">{{ profileOverview.introduction }}</p>

			<nav class="section-navigation" aria-label="In-page sections">
				<ul class="navigation-list">
					<li
						v-for="navigationItem in navigationItems"
						:key="navigationItem.sectionIdentifier"
					>
						<a
							:href="`#${navigationItem.sectionIdentifier}`"
							class="navigation-link"
							:class="{
								'navigation-link-active':
									activeSection === navigationItem.sectionIdentifier,
							}"
							@click.prevent="emit('selectSection', navigationItem.sectionIdentifier)"
						>
							<span class="navigation-indicator" aria-hidden="true"></span>
							<span class="navigation-label">{{ navigationItem.label }}</span>
						</a>
					</li>
				</ul>
			</nav>
		</div>

		<ul class="social-links-list" aria-label="External profiles">
			<li v-for="socialLink in profileOverview.socialLinks" :key="socialLink.platformName">
				<a
					:href="socialLink.destinationAddress"
					:target="socialLink.opensInNewTab ? '_blank' : undefined"
					:rel="socialLink.opensInNewTab ? 'noopener noreferrer' : undefined"
					:aria-label="socialLink.platformName"
					:title="socialLink.platformName"
					class="social-link"
				>
					<SocialIcon :icon-name="socialLink.iconName" />
				</a>
			</li>
		</ul>
	</header>
</template>

<style scoped>
.sidebar-container {
	display: flex;
	flex-direction: column;
	justify-content: space-between;
	gap: 32px;
}

.brand-mark-link {
	display: inline-flex;
	margin-bottom: 18px;
	border-radius: 10px;
	transition: transform var(--transition-standard);
}

.brand-mark-link:hover {
	transform: translateY(-2px);
}

.profile-name {
	font-size: clamp(2.15rem, 4vw, 2.85rem);
	font-weight: 700;
	line-height: 1.12;
	letter-spacing: -0.025em;
	color: var(--color-text-primary);
}

.profile-name a:hover {
	color: var(--color-accent-burnt-amber);
	transition: color var(--transition-standard);
}

.profile-headline {
	margin-top: 10px;
	font-size: 1.125rem;
	font-weight: 500;
	color: var(--color-accent-burnt-amber);
}

.profile-introduction {
	margin-top: 16px;
	max-width: 340px;
	font-size: 0.98rem;
	color: var(--color-text-secondary);
}

.section-navigation {
	display: none;
	margin-top: 52px;
}

.navigation-list {
	display: flex;
	flex-direction: column;
	gap: 8px;
}

.navigation-link {
	display: inline-flex;
	align-items: center;
	gap: 14px;
	padding: 8px 0;
	font-family: var(--font-family-mono);
	font-size: 0.78rem;
	font-weight: 500;
	letter-spacing: 0.1em;
	text-transform: uppercase;
	color: var(--color-text-muted);
	transition: color var(--transition-standard);
}

.navigation-indicator {
	width: 28px;
	height: 1px;
	background-color: var(--color-accent-earth-brown);
	transition:
		width var(--transition-standard),
		background-color var(--transition-standard);
}

.navigation-link:hover,
.navigation-link:focus-visible,
.navigation-link-active {
	color: var(--color-text-primary);
}

.navigation-link:hover .navigation-indicator,
.navigation-link:focus-visible .navigation-indicator,
.navigation-link-active .navigation-indicator {
	width: 56px;
	background-color: var(--color-accent-burnt-amber);
}

.social-links-list {
	display: flex;
	align-items: center;
	gap: 18px;
}

.social-link {
	display: inline-flex;
	align-items: center;
	justify-content: center;
	width: 38px;
	height: 38px;
	border-radius: 8px;
	border: 1px solid rgba(108, 86, 54, 0.35);
	background-color: var(--color-surface-elevated);
	color: var(--color-text-secondary);
	transition:
		color var(--transition-standard),
		border-color var(--transition-standard),
		transform var(--transition-standard);
}

.social-link:hover {
	color: var(--color-accent-burnt-amber);
	border-color: var(--color-accent-burnt-amber);
	transform: translateY(-2px);
}

@media (min-width: 1024px) {
	.sidebar-container {
		position: sticky;
		top: 0;
		max-height: 100vh;
		padding: 88px 0;
	}

	.section-navigation {
		display: block;
	}
}
</style>
