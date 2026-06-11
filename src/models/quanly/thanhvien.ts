import useInitModel from '@/hooks/useInitModel';
import { ipSlink } from '@/utils/ip';

export default () => {
	const objInit = useInitModel<ThanhVien.IRecord>('thanh-vien-cau-lac-bo', undefined, undefined, ipSlink);

	return {
		...objInit,
	};
};
