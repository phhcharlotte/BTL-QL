import { getSinhVien } from '@/services/QuanLy/ThanhVien';
import { useState } from 'react';

export default () => {
	const [loading, setLoading] = useState<boolean>();
	const [danhSachSinVien, setDanhSachSinhVien] = useState<ThanhVien.SinhVien[]>([]);
	const [page, setPage] = useState<number>(1);
	const [limit, setLimit] = useState<number>(20);
	const [total, setTotal] = useState<number>(0);

	const getSinhVienModel = async (): Promise<ThanhVien.SinhVien[]> => {
		setLoading(true);
		try {
			const response = await getSinhVien({ page, limit });
			const list = response?.data?.data?.result ?? [];
			if (page === 1) setDanhSachSinhVien(list);
			else setDanhSachSinhVien([...danhSachSinVien, ...list]);
			setTotal(response?.data?.data?.total ?? 0);

			return list;
		} catch (er) {
			return Promise.reject(er);
		} finally {
			setLoading(false);
		}
	};

	return {
		loading,
		setLoading,
		danhSachSinVien,
		setDanhSachSinhVien,
		page,
		setPage,
		limit,
		setLimit,
		total,
		setTotal,
		getSinhVienModel,
	};
};
