import { defineComponent, onMounted } from 'vue';

export const Home = defineComponent({
	name: 'Home',
	props: {},
	setup() {

		onMounted(() => {
			console.log('1111111111111111111');
			debugger;
		});

		return () => {
			return (
				<div class="home">
					app-vue3: Home
				</div>
			);
		};
	},
});