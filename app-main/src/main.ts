import { createApp } from 'vue';
import './style.css';
import { appList } from './app-list.ts';
import { AppContainer } from './components/app-container.tsx';
import { basename } from './constant';
import { newRouter } from './router.ts';
import Garfish from 'garfish';
import type { interfaces } from 'garfish';
import ElementPlus from 'element-plus';
import 'element-plus/theme-chalk/index.css';
import {GarfishEsModule} from '@garfish/es-module'
// import { router as garfishRouter } from '@garfish/router';

// 初始化 Vue 主应用
const app = createApp(AppContainer);


// 注册 Vue 插件
app.use(ElementPlus);
app.use(newRouter(basename));

// 挂载主应用
app.mount('#app');

// 配置并启动 Garfish 微前端
/* Garfish.run({
	basename: '/', // 主应用的基础路径
	// 主应用的根节点（子应用将挂载到该节点下）
	domGetter: '#subApp',
	// 禁用预加载，提高性能
	disablePreloadApp: false,
	// 子应用列表
	apps: appList,
	// plugins: [garfishRouter()],

	// 插件列表
	plugins: [GarfishEsModule()],

	// 主应用在已经打开子应用页面的前提下，跳转子应用的子路由触发子应用的视图更新，默认值为 true
	autoRefreshApp: true,


	// 生命周期钩子：子应用开始加载前
	beforeLoad(appInfo: interfaces.AppInfo) {
		console.log('子应用开始加载: beforeLoad', appInfo);
		return Promise.resolve();
	},
	// 生命周期钩子：子应用加载完成后
	afterLoad(appInfo: interfaces.AppInfo, appInstance: any) {
		console.log('子应用加载完成: afterLoad', appInfo, appInstance);
		return Promise.resolve();
	},
	// 生命周期钩子：子应用挂载前
	beforeMount(appInfo: interfaces.AppInfo, appInstance: any) {
		console.log('子应用挂载前: beforeMount', appInfo, appInstance);
		return Promise.resolve();
	},
	// 生命周期钩子：子应用挂载后
	afterMount(appInfo: interfaces.AppInfo, appInstance: any) {
		console.log('子应用挂载完成: afterMount', appInfo, appInstance);
		return Promise.resolve();
	},
	// 生命周期钩子：子应用卸载前
	beforeUnmount(appInfo: interfaces.AppInfo, appInstance: any) {
		console.log('子应用卸载前: beforeUnmount', appInfo, appInstance);
		return Promise.resolve();
	},
	// 生命周期钩子：子应用卸载后
	afterUnmount(appInfo: interfaces.AppInfo, appInstance: any) {
		console.log('子应用卸载完成: afterUnmount', appInfo, appInstance);
		return Promise.resolve();
	},
	// 错误处理
	onError(error: Error) {
		console.error('微前端错误:', error);
	},
}); */

