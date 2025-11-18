import Garfish from 'garfish';
import { Config } from './config';


export const GarfishInit = () => {
	Garfish.setExternal({

	});


	Garfish.channel.on('event', (msg: string) => {
		console.log(`主应用收到消息：${ msg }`);
	});

	Garfish.router.beforeEach((to, from, next) => {
		next();
	});

	Garfish.router.afterEach((to, from, next) => {
		next();
	});

	Garfish.router.routerChange((path) => {
		console.log('[router change]:', path);
	});

	try {
		Garfish.run(Config);
	} catch ( error ) {
		console.log('garfish init error', error);
	}
};