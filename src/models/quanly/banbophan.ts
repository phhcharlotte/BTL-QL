import useInitModel from '@/hooks/useInitModel';

export default () => {
	const objInit = useInitModel<BanBoPhan.IRecord>('ban-bo-phan-cau-lac-bo');

	return {
		...objInit,
	};
};
