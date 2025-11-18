import { vueBridge } from '@garfish/bridge-vue-v3';
import { h, createApp } from 'vue';
import './style.css';
import App from './App.vue';
import { createRouter, createWebHistory } from 'vue-router';
import { HomePage } from './components/home-page';
import type { App as AppType } from 'vue';

// 子应用路由配置
const routes = [
	{
		path: '/',
		name: 'Home',
		component: HomePage,
		meta: {
			title: '子应用用户页',
		},
	},
];

/**
 * 创建路由器
 * @param basename - 基础路径，由主应用传入
 */
function newRouter(basename: string) {
	return createRouter({
		history: createWebHistory(basename),
		routes,
	});
}

/**
 * Garfish 子应用 Provider
 * 主应用会调用这个 provider 来加载子应用
 */
export const provider = () => {
	console.log('[子应用 app-vue3-user] provider 被调用');
	return vueBridge({
		rootComponent: App,
		createApp,
		appOptions: ({ basename, dom, appName, props }) => {
			console.log('[子应用 appVue3User] 初始化参数:', { basename, dom, appName, props });
			return {
				el: dom ? dom.querySelector('#app') : '#app',
				render: () => h(App),
			};
		},
		// 注册 Vue 实例的插件（路由、状态管理等）
		handleInstance: (vueInstance: AppType, { basename, dom, appName, props, appInfo }) => {
			console.log('[子应用 appVue3User] 注册路由:', basename);
			// 注册路由器，使用主应用传入的 basename
			vueInstance.use(newRouter(basename || '/app-vue3-user'));
			
			// 可以在这里注册状态管理
			// vueInstance.use(store);
			
			// 可以接收主应用传递的 props
			if (props?.data) {
				console.log('[子应用 appVue3User] 接收到主应用数据:', props.data);
			}
		},
	});
};

// 开发环境下暴露 provider 到全局，供 Garfish 调用
// 注意：需要在模块加载后立即暴露，不能等待 __GARFISH__ 标记
window['app-vue3-user'] = {
	provider,
};
console.log('[子应用 app-vue3-user] provider 已暴露到 window["app-vue3-user"]', window['app-vue3-user']);

/**
 * 子应用独立运行逻辑
 * 当不在 Garfish 环境中时，子应用可以独立运行
 * 这样方便开发和调试
 */
if (!window.__GARFISH__) {
	console.log('[子应用 appVue3User] 独立运行模式');
	const app = createApp(App);
	app.use(newRouter('/'));
	app.mount('#app');
}

// TypeScript 类型声明
declare global {
	interface Window {
		__GARFISH__?: boolean;
		'app-vue3-user'?: {
			provider: typeof provider;
		};
	}
}
