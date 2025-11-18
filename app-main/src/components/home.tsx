import { defineComponent, reactive, onMounted } from 'vue';

export const Home = defineComponent({
	name: 'Home',
	props: {},
	setup(props) {
		const state = reactive({});

		const methods = {};

		onMounted(() => {

		});

		return () => {
			return (
				<div class="home">
					component: Home
				</div>
			);
		};
	},
});