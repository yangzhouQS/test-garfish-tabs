import GarfishInstance from 'garfish';
import portMap from '../../config.json';

export const loadApp = 'loadApp';
export const basename = '/';
export const prefixCls = 'main-app';

export type AppInfo = NonNullable<Parameters<typeof GarfishInstance.run>[0]>['apps'];

const getProxyHost = (appName: string) =>
  `http://localhost:${portMap[appName].port}`;

export const localApps: AppInfo = [
  {
    // 每个应用的 name 需要保持唯一
    name: 'app-vue3',
    activeWhen: '/app-vue3',
    sandbox: {
      // 开发环境下使用快照沙箱
      snapshot: true,
    },
    // 子应用的入口地址，可以为 HTML 地址和 JS 地址
    // 注意：entry 地址不可以与主应用+子应用激活地址相同，否则刷新时将会直接返回子应用内容
    entry: getProxyHost('app-vue3'),
  },
  {
    name: 'app-vue3-user',
    activeWhen: '/app-vue3-user',
    sandbox: {
      // 开发环境下使用快照沙箱
      snapshot: true,
    },
    // 提供不同的挂载点，react 应用使用全局的 domGetter 挂载点
    domGetter: '#submodule',
    entry: getProxyHost('app-vue3-user'),
  },
];
