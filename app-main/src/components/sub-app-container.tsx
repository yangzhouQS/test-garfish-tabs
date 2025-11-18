import { defineComponent } from 'vue';

export const SubAppContainer = defineComponent({
	name: 'SubAppContainer',
	props: {},
	setup() {
		return () => {
			return (
				<div class="SubappContainer">
					<el-alert>
						子应用加载中...
					</el-alert>
					<div id="subApp">
						子应用容器 subApp
					</div>
				</div>
			);
		};
	},
});