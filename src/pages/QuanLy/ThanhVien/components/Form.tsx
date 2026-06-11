import MyDatePicker from '@/components/MyDatePicker';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Form, Input, Select } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const FormThanhVien = (props: any) => {
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, isView, postModel, putModel, formSubmiting, visibleForm } =
		useModel('quanly.thanhvien');
	const { danhSach, getModel } = useModel('quanly.caulacbo');
	const { danhSachSinVien, getSinhVienModel } = useModel('quanly.sinhvien');
	const title = props?.title ?? '';
	useEffect(() => {
		getModel();
		getSinhVienModel();
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) form.setFieldsValue(record);
	}, [record?._id, visibleForm]);

	const onFinish = async (values: ThanhVien.IRecord) => {
		const clb = danhSach.find((item: CauLacBo.IRecord) => item._id === values.cauLacBo?._id);
		const payload: ThanhVien.IRecord = {
			...values,
			_id: record?._id ?? '',

			sinhVienSsoId: values.sinhVienSsoId,
			hoTen: values.hoTen,
			maSinhVien: values.maSinhVien,

			cauLacBoId: values.cauLacBoId,

			cauLacBo: clb,

			chucVuThanhVienCauLacBo: values.chucVuThanhVienCauLacBo,

			thoiGianBatDau: values.thoiGianBatDau?.toString?.(),
			thoiGianKetThuc: values.thoiGianKetThuc?.toString?.(),

			trangThai: values.trangThai,
			loaiThanhVien: 'Chính thức',
		};
		if (edit) {
			putModel(record?._id ?? '', payload)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel(payload)
				.then(() => form.resetFields())
				.catch((er) => console.log(er));
	};

	return (
		<Card title={(isView ? 'Xem chi tiết ' : edit ? 'Chỉnh sửa ' : 'Thêm mới ') + title?.toLowerCase()}>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Form.Item name='sinhVienSsoId' label='Chọn sinh viên' rules={[...rules.required, ...rules.text]}>
					<Select
						options={danhSachSinVien.map((item) => ({
							key: item._id,
							value: item._id,
							data: item,
							label: `${item.ten}`,
						}))}
						showSearch
						optionFilterProp='label'
						placeholder='Chọn sinh viên'
						onChange={(_, option: any) => {
							const sv = option.data;

							form.setFieldsValue({
								hoTen: sv.firstName || '' + ' ' + sv.middleName || '' + ' ' + sv.lastName || '',
								maSinhVien: sv.ma,
							});
						}}
						disabled={isView}
					/>
				</Form.Item>
				<Form.Item name='hoTen' label='Họ và tên' rules={[...rules.required, ...rules.text, ...rules.length(100)]}>
					<Input placeholder='Họ và tên' disabled={isView} />
				</Form.Item>

				<Form.Item name='maSinhVien' label='MSSV' rules={[...rules.required, ...rules.text, ...rules.length(20)]}>
					<Input placeholder='MSSV' disabled={isView} />
				</Form.Item>

				<Form.Item label='Email'>
					<Input placeholder='Email' disabled />
				</Form.Item>

				<Form.Item label='Số điện thoại'>
					<Input placeholder='Số điện thoại' disabled />
				</Form.Item>

				<Form.Item name='trangThai' label='Trạng thái'>
					<Select
						placeholder='Chọn trạng thái'
						options={[
							{ value: 'Đang hoạt động', label: 'Đang hoạt động' },
							{ value: 'Ngừng hoạt động', label: 'Ngừng hoạt động' },
						]}
						optionFilterProp='label'
						disabled={isView}
					/>
				</Form.Item>

				<Form.Item name={['cauLacBo', '_id']} label='Chọn câu lạc bộ' rules={[...rules.required, ...rules.text]}>
					<Select
						options={danhSach.map((item) => ({
							key: item._id,
							value: item._id,
							label: `${item.ten}`,
						}))}
						showSearch
						optionFilterProp='label'
						placeholder='Chọn câu lạc bộ'
						disabled={isView}
					/>
				</Form.Item>

				<Form.Item name={['danhSachBanBoPhan', 0, 'banBoPhanId']} label='Chọn Ban Bộ Phận'>
					<Input placeholder='Chọn Ban Bộ Phận' disabled={isView} />
				</Form.Item>

				<Form.Item name={['danhSachBanBoPhan', 0, 'vaiTroThanhVienBanBoPhan']} label='Vai trò'>
					<Select
						placeholder='Chọn vai trò'
						options={[
							{ value: 'TRUONG_BAN', label: 'Trưởng ban' },
							{ value: 'PHO_BAN', label: 'Phó ban' },
						]}
						optionFilterProp='label'
						disabled={isView}
					/>
				</Form.Item>

				<Form.Item name='chucVuThanhVienCauLacBo' label='Ngày gia nhập'>
					<MyDatePicker disabled />
				</Form.Item>

				<div className='form-footer'>
					<Button loading={formSubmiting} htmlType='submit' type='primary' hidden={isView}>
						{!edit ? 'Thêm mới' : 'Lưu lại'}
					</Button>
					<Button onClick={() => setVisibleForm(false)}>Hủy</Button>
				</div>
			</Form>
		</Card>
	);
};

export default FormThanhVien;
