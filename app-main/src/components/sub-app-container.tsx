import { defineComponent, reactive, onMounted } from 'vue';

export const SubAppContainer = defineComponent({
	name: 'SubAppContainer',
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
						子应用容器 submodule
					</div>
					<div id="subApp">
						子应用容器 subApp
					</div>
				</div>
			);
		};
	},
});