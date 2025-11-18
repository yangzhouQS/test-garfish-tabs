import { defineComponent, reactive, onMounted } from 'vue';
import { appList, AppConfig } from '../app-list.ts';
// import Garfish from 'garfish';
import { useRouter } from 'vue-router';
import { GarfishInit } from '../garfishInit';

/**
 * 布局组件
 * 包含导航栏和子应用容器
 */
export const Layout = defineComponent({
	name: 'Layout',
	setup() {
		const router = useRouter();
		const state = reactive({
			currentApp: '' as string,
		});

		const methods = {
			/**
			 * 切换到首页
			 */
			goHome: () => {
				router.push('/');
				state.currentApp = '';
			},
			/**
			 * 切换到关于页
			 */
			goAbout: () => {
				router.push('/about');
				state.currentApp = '';
			},
			/**
			 * 点击子应用按钮，跳转到子应用
			 * @param app - 子应用配置
			 */
			handleClickApp: (app: AppConfig) => {
				console.log('切换到子应用:', app.name);
				console.log('切换到子应用:', app);
				state.currentApp = app.name;

				// 使用 Garfish Router 进行路由跳转
				window.Garfish.router.push({
					path: app.activeWhen,
				});
			},
			/**
			 * 测试 Garfish 实例
			 */
			testGarfish: () => {
				console.log('Garfish 实例:', window.Garfish);
				console.log('已加载的应用:', window.Garfish.appInfos);
			},
		};

		onMounted(() => {
			GarfishInit();
		});

		return () => (
			<div class="layout">
				{/* 导航栏 */ }
				<div class="navbar">
					<h2 class="title">Garfish 微前端主应用</h2>
					<div class="nav-buttons">
						<el-button
							type="primary"
							plain={ state.currentApp !== '' }
							onClick={ methods.goHome }
						>
							首页
						</el-button>
						<el-button
							type="info"
							onClick={ methods.goAbout }
						>
							关于
						</el-button>
						<el-divider direction="vertical"/>
						{ appList.map((app) => (
							<el-button
								key={ app.name }
								type="success"
								plain={ state.currentApp !== app.name }
								onClick={ () => methods.handleClickApp(app) }
							>
								{ app.name }
							</el-button>
						)) }
						<el-divider direction="vertical"/>
						<el-button
							type="warning"
							onClick={ methods.testGarfish }
						>
							测试 Garfish
						</el-button>
					</div>
				</div>

				{/* 子应用容器 */ }
				<div id="subApp" class="sub-app-container">
					{/* 这里是主应用的默认内容 */ }
					{ !state.currentApp && (
						<div class="welcome-container">
							<h1>欢迎使用 Garfish 微前端框架</h1>
							<p>点击上方按钮切换到不同的子应用</p>
							<el-card class="info-card">
								<h3>当前项目配置：</h3>
								<ul>
									<li>主应用端口：3600</li>
									<li>子应用 appVue3： http://localhost:3100</li>
									<li>子应用 appVue3User： http://localhost:3200</li>
								</ul>
							</el-card>
						</div>
					) }
				</div>
				<div id="submodule"></div>
			</div>
		);
	},
});