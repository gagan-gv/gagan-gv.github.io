import { computed, onMounted, onUnmounted, ref } from 'vue'

/**
 * Provides a subtle warm radial highlight following the desktop pointer.
 */
export function usePointerGlow() {
	const pointerHorizontalPosition = ref(0)
	const pointerVerticalPosition = ref(0)
	const isPointerTrackingEnabled = ref(false)

	function handlePointerMove(pointerEvent: PointerEvent) {
		pointerHorizontalPosition.value = pointerEvent.clientX
		pointerVerticalPosition.value = pointerEvent.clientY
	}

	onMounted(() => {
		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
		const hasFinePointer = window.matchMedia('(pointer: fine)').matches

		if (!prefersReducedMotion && hasFinePointer) {
			isPointerTrackingEnabled.value = true
			window.addEventListener('pointermove', handlePointerMove, { passive: true })
		}
	})

	onUnmounted(() => {
		if (isPointerTrackingEnabled.value) {
			window.removeEventListener('pointermove', handlePointerMove)
		}
	})

	const spotlightStyle = computed(() => {
		if (!isPointerTrackingEnabled.value) {
			return {}
		}

		return {
			background: `radial-gradient(560px circle at ${pointerHorizontalPosition.value}px ${pointerVerticalPosition.value}px, var(--color-accent-burnt-amber-glow), transparent 78%)`,
		}
	})

	return {
		spotlightStyle,
	}
}
