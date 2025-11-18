import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import portMap from '../config.json';
import legacy from '@vitejs/plugin-legacy';

const appName = 'app-vue3';
const port = portMap[appName].port;
// https://vite.dev/config/
export default defineConfig(() => {
	return {
		// base: `http://localhost:${ port }`,
		base: '/',
		plugins: [
			vue(),
			vueJsx(),
			legacy({
				targets: [ 'defaults', 'IE 11' ],
				additionalLegacyPolyfills: [ 'regenerator-runtime/runtime' ],
			}),
		],
		server: {
			port: port, // 子应用端口
			cors: true, // 允许跨域（关键！）
			// origin: `http://localhost:${ port }`, // 设置 origin
			headers: {
				'Access-Control-Allow-Origin': '*',
			},
		},
		build: {
			outDir: 'dist', // 输出目录
			target: 'esnext', // 确保支持 ES 模块
		},
	};
});
