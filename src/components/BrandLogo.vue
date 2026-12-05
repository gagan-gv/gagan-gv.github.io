<script setup lang="ts">
withDefaults(
	defineProps<{
		pixelSize?: number
	}>(),
	{
		pixelSize: 40,
	},
)
</script>

<template>
	<svg
		:width="pixelSize"
		:height="pixelSize"
		viewBox="0 0 64 64"
		fill="none"
		xmlns="http://www.w3.org/2000/svg"
		role="img"
		aria-label="Gagan Chordia monogram"
	>
		<rect
			x="2"
			y="2"
			width="60"
			height="60"
			rx="14"
			fill="#090907"
			stroke="#6c5636"
			stroke-width="2"
		/>
		<path
			d="M 44.73 19.27 A 18 18 0 1 0 50 32 H 36"
			stroke="#b99d73"
			stroke-width="4.5"
			stroke-linecap="round"
			stroke-linejoin="round"
		/>
		<path
			d="M 38.72 25.28 A 9.5 9.5 0 1 0 38.72 38.72"
			stroke="#f2ede4"
			stroke-width="3.6"
			stroke-linecap="round"
		/>
	</svg>
</template>
