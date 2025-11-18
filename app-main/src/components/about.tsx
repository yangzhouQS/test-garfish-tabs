import { defineComponent, reactive } from 'vue';

// 微前端框架对比数据
interface ComparisonItem {
	title: string;
	garfish: string;
	qiankun: string;
	microApp: string;
	singleSpa: string;
}

export const About = defineComponent({
	name: 'About',
	setup() {
		const state = reactive({
			activeTab: 'intro',
		});

		// 框架对比数据
		const comparisonData: ComparisonItem[] = [
			{
				title: '开发团队',
				garfish: '字节跳动',
				qiankun: '蚂蚁金服',
				microApp: '京东',
				singleSpa: 'CanopyTax',
			},
			{
				title: '实现方案',
				garfish: 'HTML Entry + VM 沙箱',
				qiankun: 'HTML Entry + Proxy 沙箱',
				microApp: 'Web Component + Proxy',
				singleSpa: 'JS Entry',
			},
			{
				title: 'JS 沙箱',
				garfish: 'VM 快照沙箱',
				qiankun: 'Proxy 沙箱',
				microApp: 'Proxy 沙箱',
				singleSpa: '无',
			},
			{
				title: 'CSS 隔离',
				garfish: '动态样式表 + Scope',
				qiankun: 'Shadow DOM / Scoped',
				microApp: 'Shadow DOM',
				singleSpa: '需手动处理',
			},
			{
				title: '路由模式',
				garfish: '支持多种模式',
				qiankun: 'History / Hash',
				microApp: '支持多种模式',
				singleSpa: 'History',
			},
			{
				title: '预加载',
				garfish: '✅ 支持',
				qiankun: '✅ 支持',
				microApp: '✅ 支持',
				singleSpa: '❌ 不支持',
			},
			{
				title: '性能',
				garfish: '⭐⭐⭐⭐⭐',
				qiankun: '⭐⭐⭐⭐',
				microApp: '⭐⭐⭐⭐⭐',
				singleSpa: '⭐⭐⭐',
			},
			{
				title: '上手难度',
				garfish: '简单',
				qiankun: '中等',
				microApp: '简单',
				singleSpa: '较难',
			},
		];

		// 核心特性
		const features = [
			{
				icon: '🚀',
				title: '高性能',
				desc: '基于 VM 沙箱实现，性能优异，加载速度快',
			},
			{
				icon: '🛡️',
				title: '强隔离',
				desc: 'JS 沙箱 + CSS 隔离，确保应用之间互不影响',
			},
			{
				icon: '🔌',
				title: '易集成',
				desc: '支持任意框架，Vue、React、Angular 等',
			},
			{
				icon: '📦',
				title: '轻量级',
				desc: '核心包体积小，按需加载，不增加应用负担',
			},
			{
				icon: '🔄',
				title: '生命周期',
				desc: '完善的生命周期钩子，精细控制应用加载',
			},
			{
				icon: '🌐',
				title: '路由联动',
				desc: '主子应用路由无缝衔接，用户体验流畅',
			},
		];

		const methods = {
			setActiveTab: (tab: string) => {
				state.activeTab = tab;
			},
		};

		return () => (
			<div class="about-page">
				{/* 头部横幅 */}
				<div class="about-header">
					<div class="header-content">
						<h1 class="title">
							<span class="logo">🐟</span>
							Garfish
						</h1>
						<p class="subtitle">字节跳动出品的微前端框架</p>
						<p class="description">
							一个强大、高性能、易使用的微前端解决方案
						</p>
						<div class="header-actions">
							<el-button type="primary" size="large">
								<i class="el-icon-star-off" /> 开始使用
							</el-button>
							<el-button size="large">
								<i class="el-icon-document" /> 查看文档
							</el-button>
						</div>
					</div>
				</div>

				{/* 标签页切换 */}
				<div class="about-tabs">
					<el-tabs v-model={state.activeTab} class="custom-tabs">
						<el-tab-pane label="框架介绍" name="intro">
							{/* 核心特性 */}
							<div class="features-section">
								<h2 class="section-title">核心特性</h2>
								<div class="features-grid">
									{features.map((feature) => (
										<el-card key={feature.title} class="feature-card" shadow="hover">
											<div class="feature-icon">{feature.icon}</div>
											<h3 class="feature-title">{feature.title}</h3>
											<p class="feature-desc">{feature.desc}</p>
										</el-card>
									))}
								</div>
							</div>

							{/* 优势说明 */}
							<div class="advantages-section">
								<h2 class="section-title">为什么选择 Garfish？</h2>
								<div class="advantages-content">
									<el-card class="advantage-card">
										<h3>🎯 生产级别的稳定性</h3>
										<p>
											由字节跳动前端架构团队开发和维护，已在今日头条、抖音、飞书等
											多个大型应用中稳定运行，经过了海量用户的验证。
										</p>
									</el-card>

									<el-card class="advantage-card">
										<h3>⚡ 卓越的性能表现</h3>
										<p>
											采用创新的 VM 沙箱技术，相比传统的 Proxy 沙箱，
											在性能上有显著提升。支持预加载、懒加载等多种优化策略。
										</p>
									</el-card>

									<el-card class="advantage-card">
										<h3>🔒 完善的隔离机制</h3>
										<p>
											提供强大的 JavaScript 和 CSS 隔离能力，
											确保不同应用之间互不干扰，避免样式冲突和全局变量污染。
										</p>
									</el-card>

									<el-card class="advantage-card">
										<h3>🛠️ 开发体验友好</h3>
										<p>
											简单易用的 API 设计，完善的 TypeScript 支持，
											丰富的官方文档和示例，让开发者能够快速上手。
										</p>
									</el-card>
								</div>
							</div>
						</el-tab-pane>

						<el-tab-pane label="框架对比" name="comparison">
							<div class="comparison-section">
								<h2 class="section-title">主流微前端框架对比</h2>
								<p class="comparison-intro">
									以下是 Garfish 与其他主流微前端框架的详细对比，
									帮助你选择最适合的解决方案。
								</p>

								<div class="comparison-table">
									<el-table data={comparisonData} stripe border>
										<el-table-column prop="title" label="对比项" width="150" fixed />
										<el-table-column label="Garfish" width="220">
											{{
												default: (scope: any) => (
													<span class="highlight-garfish">{scope.row.garfish}</span>
												),
											}}
										</el-table-column>
										<el-table-column prop="qiankun" label="qiankun" width="220" />
										<el-table-column prop="microApp" label="Micro-App" width="220" />
										<el-table-column prop="singleSpa" label="Single-SPA" width="220" />
									</el-table>
								</div>

								{/* 详细说明 */}
								<div class="comparison-details">
									<h3>详细说明</h3>
									<el-collapse>
										<el-collapse-item title="🔸 Garfish vs qiankun" name="1">
											<p>
												<strong>相同点：</strong>都采用 HTML Entry 方案，使用门槛低。
											</p>
											<p>
												<strong>不同点：</strong>
												<ul>
													<li>Garfish 使用 VM 沙箱，性能更优</li>
													<li>qiankun 基于 single-spa，生态更成熟</li>
													<li>Garfish 的路由系统更加灵活</li>
												</ul>
											</p>
										</el-collapse-item>

										<el-collapse-item title="🔸 Garfish vs Micro-App" name="2">
											<p>
												<strong>相同点：</strong>都注重性能和开发体验。
											</p>
											<p>
												<strong>不同点：</strong>
												<ul>
													<li>Micro-App 基于 Web Component，更符合标准</li>
													<li>Garfish 的沙箱机制更加灵活可控</li>
													<li>两者性能都非常优秀</li>
												</ul>
											</p>
										</el-collapse-item>

										<el-collapse-item title="🔸 Garfish vs Single-SPA" name="3">
											<p>
												<strong>Single-SPA</strong> 是最早的微前端框架，
												但需要手动处理很多细节。
											</p>
											<p>
												<strong>Garfish 的优势：</strong>
												<ul>
													<li>开箱即用的沙箱和样式隔离</li>
													<li>更简单的 API 设计</li>
													<li>更好的开发体验</li>
												</ul>
											</p>
										</el-collapse-item>
									</el-collapse>
								</div>
							</div>
						</el-tab-pane>

						<el-tab-pane label="适用场景" name="scenarios">
							<div class="scenarios-section">
								<h2 class="section-title">适用场景</h2>

								<div class="scenarios-grid">
									<el-card class="scenario-card" shadow="hover">
										<div class="scenario-icon">🏢</div>
										<h3>大型企业应用</h3>
										<p>
											多团队协作开发，需要将不同业务模块拆分为独立应用，
											实现团队自治和技术栈自由。
										</p>
									</el-card>

									<el-card class="scenario-card" shadow="hover">
										<div class="scenario-icon">🔄</div>
										<h3>渐进式重构</h3>
										<p>
											老项目需要技术升级，通过微前端方式逐步迁移，
											新老应用并存，降低重构风险。
										</p>
									</el-card>

									<el-card class="scenario-card" shadow="hover">
										<div class="scenario-icon">🎨</div>
										<h3>多技术栈融合</h3>
										<p>
											项目中需要同时使用 Vue、React、Angular 等不同框架，
											通过 Garfish 实现统一管理。
										</p>
									</el-card>

									<el-card class="scenario-card" shadow="hover">
										<div class="scenario-icon">⚡</div>
										<h3>按需加载优化</h3>
										<p>
											应用功能模块较多，希望按需加载以提升首屏性能，
											减少主应用体积。
										</p>
									</el-card>
								</div>
							</div>
						</el-tab-pane>
					</el-tabs>
				</div>

				{/* 底部信息 */}
				<div class="about-footer">
					<el-card>
						<h3>🔗 相关链接</h3>
						<div class="footer-links">
							<a href="https://github.com/modern-js-dev/garfish" target="_blank">
								<el-button type="primary" plain>GitHub</el-button>
							</a>
							<a href="https://garfish.dev/" target="_blank">
								<el-button type="success" plain>官方文档</el-button>
							</a>
							<a href="https://github.com/modern-js-dev/garfish/issues" target="_blank">
								<el-button type="warning" plain>Issues</el-button>
							</a>
						</div>
					</el-card>
				</div>
			</div>
		);
	},
});