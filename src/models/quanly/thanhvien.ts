import useInitModel from '@/hooks/useInitModel';

export default () => {
	const objInit = useInitModel<ThanhVien.IRecord>('thanh-vien-cau-lac-bo');

	return {
		...objInit,
	};
};
