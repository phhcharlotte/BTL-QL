import MyDatePicker from '@/components/MyDatePicker';
import UploadFile from '@/components/Upload/UploadFile';
import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Form, Input } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const FormCauLacBo = (props: any) => {
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, isView, postModel, putModel, formSubmiting, visibleForm } =
		useModel('quanly.caulacbo');
	const title = props?.title ?? '';

	useEffect(() => {
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) form.setFieldsValue(record);
	}, [record?._id, visibleForm]);

	const onFinish = async (values: CauLacBo.IRecord) => {
		console.log(values);
		const payload = {
			...values,
			logo: (values.logo as any)?.fileList?.[0]?.url || (values.logo as any)?.fileList?.[0]?.thumbUrl || '',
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
				<Form.Item name='ten' label='Tên câu lạc bộ' rules={[...rules.required, ...rules.text, ...rules.length(20)]}>
					<Input placeholder='Tên câu lạc bộ' disabled={isView} />
				</Form.Item>

				<Form.Item name='mucDich' label='Mô tả'>
					<Input placeholder='Mô tả' disabled={isView} />
				</Form.Item>

				<Form.Item name='ma' label='Ngày thành lập'>
					<MyDatePicker disabled />
				</Form.Item>

				<Form.Item name='logo' label='Logo/Ảnh đại diện'>
					<UploadFile isAvatar={true} disabled={isView} />
				</Form.Item>

				<Form.Item name='ma' label='Trạng thái hoạt động'>
					<Input placeholder='Trạng thái hoạt động' disabled />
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

export default FormCauLacBo;
