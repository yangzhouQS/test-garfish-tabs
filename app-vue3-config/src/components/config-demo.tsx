import { defineComponent, reactive, onMounted } from 'vue';

export const ConfigDemo = defineComponent({
	name: 'ConfigDemo',
	props: {},
	setup(props) {
		const state = reactive({});

		const methods = {};

		onMounted(() => {

		});

		return () => {
			return (
				<div class="config-demo">
					component: ConfigDemo
				</div>
			);
		};
	},
});