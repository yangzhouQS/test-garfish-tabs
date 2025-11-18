import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import portMap from '../config.json';

const appName = 'app-vue3-user';
const port = portMap[appName].port;
// https://vite.dev/config/
export default defineConfig({
	base: `http://localhost:${port}/`,
	plugins: [
		vue(),
		vueJsx(),
	],
	// 开发服务器配置
	server: {
		port: port, // 子应用端口
		cors: true, // 允许跨域（关键！）
		origin: `http://localhost:${port}`, // 设置 origin
		headers: {
			'Access-Control-Allow-Origin': '*',
		},
	},
});
