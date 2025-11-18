import { createApp } from 'vue';
import './style.css';
import { appList } from './app-list';
import { AppContainer } from './components/app-container';
import { basename } from './constant';
import { newRouter } from './router/router';
import ElementPlus from 'element-plus';
import 'element-plus/theme-chalk/index.css';
import { vueBridge } from '@garfish/bridge-vue-v3';
import Garfish from 'garfish';
import { GarfishEsModule } from '@garfish/es-module';

// 初始化 Vue 主应用
const app = createApp(AppContainer);


console.log(`mian-basename = ${basename}`);
// 注册 Vue 插件
app.use(ElementPlus);
app.use(newRouter(basename));

// 配置并启动 Garfish 微前端
Garfish.run({
	basename: '/', // 主应用的基础路径
	sandbox: {
		open: true, // 开启沙箱模式
	},
	// 子应用列表
	apps: appList,
	/* apps: [
		{
			name: 'app-vue3-config',
			activeWhen: '/app-vue3-config', // 当路由匹配 '/vue-app' 时加载子应用
			entry: 'http://localhost:3100', // html入口
			domGetter: '#subApp',
		},
		{
			name: 'app-vue3-user',
			activeWhen: '/app-vue3-user', // 当路由匹配 '/vue-app' 时加载子应用
			entry: 'http://localhost:3200', // html入口
			domGetter: '#subApp',
		},
		{
			name: 'vue-app-demo',
			activeWhen: '/vue-app-demo', // 当路由匹配 '/vue-app' 时加载子应用
			entry: 'http://localhost:3300', // html入口
			domGetter: '#subApp',
		},
	], */

	// 插件列表
	plugins: [GarfishEsModule()],

	beforeLoad(appInfo) {
		console.log('子应用开始加载', appInfo);
	},
	afterLoad(appInfo) {
		console.log('子应用加载完成', appInfo.name);
	},
	errorLoadApp(error, appInfo) {
		console.log('子应用加载异常', appInfo.name);
		console.error(error);
	},
	beforeMount(appInfo) {
		console.log('子应用开始渲染', appInfo.name);
	},
	afterMount(appInfo) {
		console.log('子应用渲染结束', appInfo.name);
	},
	// 提供了该 hook，错误将不会 throw 到文档流中（不会被全局错误监听到），提供给开发者决定如何处理错误
	errorMountApp(error, appInfo) {
		console.log('子应用渲染异常', appInfo.name);
		console.error('xxxx', error);
	},
	beforeUnmount(appInfo) {
		console.log('子应用开始销毁', appInfo.name);
	},
	afterUnmount(appInfo) {
		console.log('子应用销毁结束', appInfo.name);
	},
	// 提供了该 hook，错误将不会 throw 到文档流中（不会被全局错误监听到），提供给开发者决定如何处理错误
	errorUnmountApp(error, appInfo) {
		console.log('子应用销毁异常', appInfo.name);
		console.error(error);
	},
});


app.mount('#app');



