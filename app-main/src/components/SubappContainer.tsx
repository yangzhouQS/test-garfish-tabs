import { defineComponent, reactive, onMounted } from 'vue';

export const SubappContainer = defineComponent({
	name: 'SubappContainer',
	props: {},
	setup(props) {
		const state = reactive({});

		const methods = {};

		onMounted(() => {

		});

		return () => {
			return (
				<div class="SubappContainer">
					<el-alert>
						子应用加载中...
					</el-alert>
					<div id="submodule">
						子应用容器
					</div>
				</div>
			);
		};
	},
});