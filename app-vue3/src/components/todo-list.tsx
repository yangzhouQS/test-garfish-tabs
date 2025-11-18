import { defineComponent, reactive, onMounted } from 'vue';

export const TodoList = defineComponent({
	name: 'TodoList',
	props: {},
	setup(props) {
		const state = reactive({});

		const methods = {};

		onMounted(() => {

		});

		return () => {
			return (
				<div class="todo-list">
					component: TodoList
				</div>
			);
		};
	},
});