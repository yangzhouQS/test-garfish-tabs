import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';

// https://vite.dev/config/
export default defineConfig(() => {
	return {
		base: './',
		plugins: [
			vue(),
			vueJsx(),
		],
		server: {
			port: 3100, // 子应用端口
			cors: true, // 允许跨域（关键！）
		},
		build: {
			outDir: 'dist', // 输出目录
			target: 'esnext', // 确保支持 ES 模块
		},
	};
});
