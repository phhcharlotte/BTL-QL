declare module ThanhVien {
	export interface IRecord {
		_id: string;
		sinhVienSsoId?: string;
		hoTen?: string;
		maSinhVien?: string;
		cauLacBoId?: string;
		cauLacBo?: {
			_id?: string;
			ten?: string;
			logo?: string;
			slogan?: string;
			mucDich?: string;
			yNghia?: string;
			donViQuanLy?: string;
			noiQuyQuyChe?: string;
			quyetDinhThanhLap?: string;
		};
		chucVuThanhVienCauLacBo?: string;
		thoiGianBatDau?: string;
		thoiGianKetThuc?: string;
		danhSachBanBoPhan?: IBanBoPhan[];
		trangThai?: string;
		loaiThanhVien: string;
	}

	interface IBanBoPhan {
		vaiTroThanhVienBanBoPhan?: string;
		banBoPhanId?: string;
	}

	export interface SinhVien {
		_id: string;
		ten?: string;
		ma?: string;
		lastName?: string;
		middleName?: string;
		firstName?: string;
	}
}
