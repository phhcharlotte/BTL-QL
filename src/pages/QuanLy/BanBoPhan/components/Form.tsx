import rules from '@/utils/rules';
import { resetFieldsForm } from '@/utils/utils';
import { Button, Card, Form, Input, Select } from 'antd';
import { useEffect } from 'react';
import { useModel } from 'umi';

const FormBanBoPhan = (props: any) => {
	const [form] = Form.useForm();
	const { record, setVisibleForm, edit, isView, postModel, putModel, formSubmiting, visibleForm } =
		useModel('quanly.banbophan');
	const { danhSach, getModel } = useModel('quanly.caulacbo');
	const title = props?.title ?? '';
	useEffect(() => {
		getModel();
		if (!visibleForm) resetFieldsForm(form);
		else if (record?._id) form.setFieldsValue(record);
	}, [record?._id, visibleForm]);

	const onFinish = async (values: BanBoPhan.IRecord) => {
		if (edit) {
			putModel(record?._id ?? '', values)
				.then()
				.catch((er) => console.log(er));
		} else
			postModel(values)
				.then(() => form.resetFields())
				.catch((er) => console.log(er));
	};

	return (
		<Card title={(isView ? 'Xem chi tiết ' : edit ? 'Chỉnh sửa ' : 'Thêm mới ') + title?.toLowerCase()}>
			<Form onFinish={onFinish} form={form} layout='vertical'>
				<Form.Item name='cauLacBoId' label='Chọn câu lạc bộ' rules={[...rules.required, ...rules.text]}>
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
				<Form.Item name='ten' label='Tên ban' rules={[...rules.required, ...rules.text, ...rules.length(20)]}>
					<Input placeholder='Tên ban' disabled={isView} />
				</Form.Item>

				<Form.Item name='moTa' label='Mô tả Chức Năng/Nhiệm vụ'>
					<Input placeholder='Mô tả' disabled={isView} />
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

export default FormBanBoPhan;
