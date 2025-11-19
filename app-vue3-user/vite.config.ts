import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';
import vueJsx from '@vitejs/plugin-vue-jsx';

// https://vite.dev/config/
export default defineConfig({
	base: "./",
	plugins: [
		vue(),
		vueJsx(),
	],
	// 开发服务器配置
	server: {
		port: 3200, // 子应用端口
		cors: true, // 允许跨域（关键！）
	},
});
