import axios from '@/utils/axios';
import { ipQldt } from '@/utils/ip';

export async function getSinhVien(payload: { page: number; limit: number; condition?: any }) {
	return axios.get(`${ipQldt}/sinh-vien/page`, { params: payload });
}
