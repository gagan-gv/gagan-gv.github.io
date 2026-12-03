import { onMounted, onUnmounted, ref } from 'vue'
import type { SectionIdentifier } from '@/types/portfolio'

/**
 * Tracks the section currently visible in the viewport for sidebar navigation highlighting.
 */
export function useActiveSection(sectionIdentifiers: SectionIdentifier[]) {
	const activeSection = ref<SectionIdentifier>(sectionIdentifiers[0] ?? 'about')
	let sectionObserver: IntersectionObserver | null = null

	function handleIntersection(observerEntries: IntersectionObserverEntry[]) {
		const visibleEntries = observerEntries.filter((entry) => entry.isIntersecting)
		if (visibleEntries.length === 0) {
			return
		}

		const topMostEntry = visibleEntries.reduce((closestEntry, currentEntry) =>
			currentEntry.boundingClientRect.top < closestEntry.boundingClientRect.top
				? currentEntry
				: closestEntry,
		)

		const matchedIdentifier = topMostEntry.target.getAttribute('id') as SectionIdentifier | null
		if (matchedIdentifier) {
			activeSection.value = matchedIdentifier
		}
	}

	function scrollToSection(sectionIdentifier: SectionIdentifier) {
		const targetElement = document.getElementById(sectionIdentifier)
		if (!targetElement) {
			return
		}

		activeSection.value = sectionIdentifier
		targetElement.scrollIntoView({ behavior: 'smooth', block: 'start' })
	}

	onMounted(() => {
		sectionObserver = new IntersectionObserver(handleIntersection, {
			rootMargin: '-20% 0px -55% 0px',
			threshold: 0.05,
		})

		for (const identifier of sectionIdentifiers) {
			const sectionElement = document.getElementById(identifier)
			if (sectionElement) {
				sectionObserver.observe(sectionElement)
			}
		}
	})

	onUnmounted(() => {
		if (sectionObserver) {
			sectionObserver.disconnect()
		}
	})

	return {
		activeSection,
		scrollToSection,
	}
}
