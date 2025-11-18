import { vueBridge, type optionsType } from '@garfish/bridge-vue-v3';
import { createApp, h } from 'vue';
import './style.css';
import { createRouter, createWebHistory } from 'vue-router';
import App from './App.vue';
import { Home } from './components/home';
import type { App as AppType } from 'vue';
import { TodoList } from './components/todo-list.tsx';

// 判断是否被 Garfish 微前端接管
const inMicro = (window as any).__GARFISH__ === true;

// 子应用路由配置
const routes = [
	{ path: '/', redirect: '/home' },
	{ path: '/home', component: Home },
	{ path: '/toDoList', component: TodoList },
];

function createRouterWithBasename(basename: string = '/') {
	return createRouter({
		history: createWebHistory(basename),
		routes,
	});
}

// 创建独立运行时的路由实例
const standaloneRouter = createRouterWithBasename();


/**
 * Garfish 子应用 Provider
 * 主应用会调用这个 provider 来加载子应用
 */
const bridge = vueBridge({
	createApp,
	rootComponent: App,
	/*
	appOptions: ({ basename, dom, appName, props }) => {
		console.log('[子应用 appVue3] 初始化参数:', { basename, dom, appName, props });
		return {
			el: dom ? dom.querySelector('#app') : '#app',
			render: () => h(App),
		};
	}, */
	// 注册 Vue 实例的插件（路由、状态管理等）
	handleInstance: (vueInstance: AppType, { basename, dom, appName, props, appInfo }) => {
		console.log('==============app-vue3============',basename, dom, appName, props, appInfo);
		// 注册路由器，使用主应用传入的 basename
		vueInstance.use(createRouterWithBasename(basename || '/app-vue3'));

		// 可以接收主应用传递的 props
		if (props?.data) {
			console.log('[子应用 appVue3] 接收到主应用数据:', props.data);
		}
	},
});

const bootstrap = () => {
	if (!inMicro) {
		console.log('[子应用 appVue3] 独立运行模式');
		const app = createApp(App);
		app.use(standaloneRouter);
		app.mount('#app');
	}
};
bootstrap();

export const provider = bridge //主应用会探查到 provider 并渲染子应用

