import { defineComponent, onMounted } from 'vue';
import { ConfigDemo } from './config-demo.tsx';

export const Home = defineComponent({
	name: 'Home',
	props: {},
	setup() {
		onMounted(() => {
			console.log('1111111111111111111');
		});

		return () => {
			return <div class="home">
				我是首页
			</div>;
		};
	},
});