<template>
	<footer class="site-footer">
		<p class="footer-text">
			Built with Vue 3 and TypeScript. You can find my code on
			<a
				href="https://github.com/gagan-gv"
				target="_blank"
				rel="noopener noreferrer"
				class="footer-link"
			>
				GitHub
			</a>
			and reach out on
			<a
				href="https://in.linkedin.com/in/gagan-chordia"
				target="_blank"
				rel="noopener noreferrer"
				class="footer-link"
				>LinkedIn</a
			>.
		</p>
	</footer>
</template>

<style scoped>
.site-footer {
	padding-top: 20px;
	border-top: 1px solid rgba(108, 86, 54, 0.25);
}

.footer-text {
	font-size: 0.88rem;
	line-height: 1.6;
	color: var(--color-text-muted);
}

.footer-link {
	color: var(--color-text-secondary);
	text-decoration: underline;
	text-decoration-color: var(--color-accent-earth-brown);
	text-underline-offset: 4px;
	transition:
		color var(--transition-standard),
		text-decoration-color var(--transition-standard);
}

.footer-link:hover {
	color: var(--color-accent-burnt-amber);
	text-decoration-color: var(--color-accent-burnt-amber);
}
</style>
