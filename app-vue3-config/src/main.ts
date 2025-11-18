import { vueBridge } from '@garfish/bridge-vue-v3';
import { createApp } from 'vue';
import './style.css';
import { createRouter, createWebHistory } from 'vue-router';
import App from './App.vue';
import { ConfigDemo } from './components/config-demo.tsx';
import { Home } from './components/home.tsx';
import { MainPage } from './components/main-page.tsx';
import { TodoList } from './components/todo-list.tsx';
import ElementPlus from 'element-plus';
import 'element-plus/theme-chalk/index.css';

// 子应用路由配置
const routes = [
	{ path: '/', component: MainPage },
	{ path: '/home', name: 'home', component: Home },
	{ path: '/todo-list', component: TodoList },
	{ path: '/config-demo', component: ConfigDemo },
];

function createRouterWithBasename(basename: string | undefined) {
	console.log(`basename ----- ${ basename }`);
	const router = createRouter({
		history: createWebHistory(basename),
		routes,
	});
	return router;
}


const bridge = vueBridge({
	// 传入 Vue 的根组件
	createApp,
	rootComponent: App,
	// 注册 Vue 实例的插件（路由、状态管理等）
	handleInstance: (vueInstance, props) => {
		// 在这里可以对 app 实例做一些处理，比如添加插件或状态管理
		console.log(vueInstance, props);
		// vueInstance.use(ElementPlus);
		// 注册路由器，使用主应用传入的 basename
		vueInstance.use(createRouterWithBasename('/app-vue3-config'));
	},
});

const bootstrap = async () => {
	if (!window.__GARFISH__) {
		console.log('[子应用 appVue3] 独立运行模式');
		const app = createApp(App);
		app.use(createRouterWithBasename('/'));
		app.mount('#app');
	}
};
bootstrap();

export const provider = bridge; //主应用会探查到 provider 并渲染子应用

