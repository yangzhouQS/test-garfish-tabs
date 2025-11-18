import type { interfaces } from 'garfish';

// 定义子应用配置类型
export interface AppConfig extends interfaces.AppInfo {
	name: string;
	entry: string;
	activeWhen: string;
	props?: Record<string, any>;
}

// 子应用列表配置
export const appList: AppConfig[] = [
	{
		name: 'app-vue3-config', // 子应用唯一标识（必填）
		entry: 'http://localhost:3100/', // 子应用入口（HTML 地址，必填）
		activeWhen: '/app-vue3-config', // 路由匹配时激活该子应用（可选，支持数组）
		props: {
			basename: '/app-vue3-config',
			data: {
				userInfo: 'config自定义配置应用',
			},
		},
		domGetter: '#subApp',
	},
	{
		name: 'app-vue3-user', // 第二个子应用
		entry: 'http://localhost:3200/',
		activeWhen: '/app-vue3-user',
		props: {
			basename: '/app-vue3-user',
			data: {
				userInfo: '主应用用户信息 - User应用',
			},
		},
		domGetter: '#subApp',
	},
	{
		name: 'vue-app-demo', // 第二个子应用
		entry: 'http://localhost:3300/',
		activeWhen: '/vue-app-demo',
		props: {
			basename: '/vue-app-demo',
			data: {
				userInfo: '主应用用户信息 - vue-app-demo 应用',
			},
		},
		domGetter: '#subApp',
	},
];