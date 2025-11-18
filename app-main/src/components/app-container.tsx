import { defineComponent } from 'vue';
import { RouterView } from 'vue-router';

/**
 * 主应用根组件
 * 负责渲染路由内容
 */
export const AppContainer = defineComponent({
	name: 'AppContainer',
	setup() {
		return () => (
			<div class="app-container">
				<RouterView />
			</div>
		);
	},
});