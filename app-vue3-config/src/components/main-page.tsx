import { defineComponent, reactive, onMounted } from 'vue';

export const MainPage = defineComponent({
	name: 'MainPage',
	props: {},
	setup(props) {
		const state = reactive({
			num: 0
		});

		const methods = {};

		onMounted(() => {

		});

		return () => {
			return (
				<div class="main-page">
					<input type="number" v-model={state.num}/>
					<p>
						num = {state.num}
					</p>
					mian-page
				</div>
			);
		};
	},
});