import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import portMap from '../config.json';

const appName = 'app-main';
const port = portMap[appName].port;
// https://vite.dev/config/
export default defineConfig({
	base: `http://localhost:${ port }`,
	plugins: [
		vue(),
		vueJsx(),
	],
	// 主应用服务器配置
	server: {
		port: port, // 主应用端口
		cors: true, // 允许跨域
		origin: `http://localhost:${ port }`,
		headers: {
			// 允许子应用跨域访问（关键！否则主应用无法加载子应用资源）
			'Access-Control-Allow-Origin': '*',
			'Access-Control-Allow-Methods': '*',
			'Access-Control-Allow-Headers': '*',
		},
	},
});
