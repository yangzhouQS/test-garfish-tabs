import { createRouter, createWebHistory, type Router } from 'vue-router';
import { About } from '../components/about';
import { Layout } from '../components/layout';
import { SubAppContainer } from '../components/sub-app-container';

const routes = [
	{
		path: '/',
		name: 'Home',
		component: Layout,
		meta: {
			title: '首页',
		},
		children: [
			// 子应用路由占位，实际由 Garfish 控制
			{
				path: '/app-vue3-config/:pathMatch(.*)*',
				name: 'app-vue3-config',
				component: SubAppContainer,
				meta: {
					title: '测试配置子应用',
				},
			},
			{
				path: '/app-vue3-user/:pathMatch(.*)*',
				name: 'appVue3User',
				component: SubAppContainer,
				meta: {
					title: 'Vue3 User 子应用',
				},
			},
			{
				path: '/vue-app-demo/:pathMatch(.*)*',
				name: 'vue-app-demo',
				component: SubAppContainer,
				meta: {
					title: 'Vue3 User 子应用',
				},
			},
		]
	},
	{
		path: '/about',
		name: 'About',
		component: About,
		meta: {
			title: '关于',
		},
	},

]

/**
 * 创建路由器
 * @param basename - 基础路径
 */
export function newRouter(basename: string): Router {
	const router = createRouter({
		history: createWebHistory(basename),
		routes,
		strict: true,
	});

	return router;
}
