import { defineComponent, reactive, onMounted } from 'vue';

export const HomePage = defineComponent({
	name: 'HomePage',
	props: {},
	setup(props) {
		const state = reactive({});

		const methods = {};

		onMounted(() => {

		});

		return () => {
			return (
				<div class="home-page">
					component: HomePage vue3-user xxx
				</div>
			);
		};
	},
});