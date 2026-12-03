import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '@/views/HomeView.vue'

const router = createRouter({
	history: createWebHistory(import.meta.env.BASE_URL),
	routes: [
		{
			path: '/',
			name: 'home',
			component: HomeView,
		},
		{
			path: '/:pathMatch(.*)*',
			redirect: '/',
		},
	],
	scrollBehavior(targetRoute) {
		if (targetRoute.hash) {
			return {
				el: targetRoute.hash,
				behavior: 'smooth',
			}
		}

		return { top: 0 }
	},
})

export default router
