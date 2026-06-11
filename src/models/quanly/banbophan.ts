import useInitModel from '@/hooks/useInitModel';
import { ipSlink } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<BanBoPhan.IRecord>('ban-bo-phan-cau-lac-bo', undefined, undefined, ipSlink);

	return {
		...objInit,
	};
};
