<script setup lang="ts">
defineProps<{
	paragraphs: string[]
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
</style>
