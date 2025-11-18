import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';
import portMap from '../config.json';

const appName = 'app-vue3';
const port = portMap[appName].port;
// https://vite.dev/config/
export default defineConfig(() => {
	return {
		base: `http://localhost:${ port }`,
		plugins: [ vue(), vueJsx() ],
		server: {
			port: port, // 子应用端口
			cors: true, // 允许跨域（关键！）
			origin: `http://localhost:${ port }`, // 设置 origin
		},
		build: {
			target: 'es2015',
			lib: {
				entry: "./src/main.ts",
				name: 'app-vue3',
				formats: ['umd'],
				fileName: () => 'main.js'
			},
			rollupOptions: {
				output: {
					// 确保 UMD 包裹格式正确
					format: 'umd',
					interop: 'auto'
				}
			}
		},
	};
});
