import useInitModel from '@/hooks/useInitModel';
import { ipSlink } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<CauLacBo.IRecord>('cau-lac-bo', undefined, undefined, ipSlink);

	return {
		...objInit,
	};
};
