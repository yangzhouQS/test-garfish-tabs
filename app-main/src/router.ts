import { createRouter, createWebHistory, type Router } from 'vue-router';
import { About } from './components/about.tsx';
import { Layout } from './components/layout.tsx';
import { SubappContainer } from './components/SubappContainer';

/**
 * 创建路由器
 * @param basename - 基础路径
 */
export function newRouter(basename: string): Router {
	const router = createRouter({
		history: createWebHistory(basename),
		routes: [
			{
				path: '/',
				name: 'Home',
				component: Layout,
				meta: {
					title: '首页',
				},
			},
			{
				path: '/about',
				name: 'About',
				component: About,
				meta: {
					title: '关于',
				},
			},
			// 子应用路由占位，实际由 Garfish 控制
			{
				path: '/app-vue3/:pathMatch(.*)*',
				name: 'appVue3',
				component: SubappContainer,
				meta: {
					title: 'Vue3 子应用',
				},
			},
			{
				path: '/app-vue3-user/:pathMatch(.*)*',
				name: 'appVue3User',
				component: SubappContainer,
				meta: {
					title: 'Vue3 User 子应用',
				},
			}
		],
	});

	// 路由守卫
	/* router.beforeEach((to, from, next) => {
		console.log('主应用路由跳转:', from.path, '->', to.path);
		// 设置页面标题
		if (to.meta?.title) {
			document.title = to.meta.title as string;
		}
		next();
	}); */
	return router;
}
