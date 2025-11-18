import { vueBridge } from '@garfish/bridge-vue-v3';
import { createApp, h } from 'vue';
import './style.css';
import { createRouter, createWebHistory } from 'vue-router';
import App from './App.vue';
import { Home } from './components/home';
import type { App as AppType } from 'vue';
import { TodoList } from './components/todo-list.tsx';

console.log('---------子应用 init：app-vue3');

// 子应用路由配置
const routes = [
	{ path: '/home', component: Home },
	{ path: '/toDoList', component: TodoList },
];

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
export const provider = vueBridge({
	rootComponent: App,
	appOptions: ({ basename, dom, appName, props }) => {
		console.log('[子应用 appVue3] 初始化参数:', { basename, dom, appName, props });
		return {
			el: '#app',
			render: () => h(App),
		};
	},
	// 注册 Vue 实例的插件（路由、状态管理等）
	handleInstance: (vueInstance: AppType, { basename, dom, appName, props, appInfo }) => {
		console.log('[子应用 appVue3] 注册路由:', basename);
		console.log('appInfo - ', appInfo, dom, appName, appInfo);
		// 注册路由器，使用主应用传入的 basename
		vueInstance.use(newRouter(basename || '/app-vue3'));
		console.log('vueInstance 111 = ', vueInstance);

		// 可以在这里注册状态管理
		// vueInstance.use(store);

		// 可以接收主应用传递的 props
		if (props?.data) {
			console.log('[子应用 appVue3] 接收到主应用数据:', props.data);
		}
	},
});

/**
 * 子应用独立运行逻辑
 * 当不在 Garfish 环境中时，子应用可以独立运行
 * 这样方便开发和调试
 */
if (!window.__GARFISH__) {
	console.log('[子应用 appVue3] 独立运行模式');
	const app = createApp(App);
	app.use(newRouter('/'));
	app.mount('#app');
}
