import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import { BookOutlined, DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Popconfirm, Tooltip } from 'antd';
import { useModel } from 'umi';
import Form from './components/Form';

const CauLacBoPage = () => {
	const { getModel, page, limit, deleteModel, handleEdit, handleView } = useModel('quanly.caulacbo');

	const columns: IColumn<CauLacBo.IRecord>[] = [
		{
			title: 'Tên câu lạc bộ',
			dataIndex: 'ten',
			width: 80,
			filterType: 'string',
			sortable: true,
			resizable: true,
		},
		{
			title: 'Mô tả',
			dataIndex: 'mucDich',
			width: 250,
			minWidth: 150,
			maxWidth: 600,
			filterType: 'string',
			sortable: false,
			resizable: true,
		},
		{
			title: 'Số lượng ban',
			align: 'center',
			width: 100,
			filterType: 'string',
			sortable: false,
			resizable: true,
		},
		{
			title: 'Số lượng thành viên',
			align: 'center',
			width: 100,
			filterType: 'string',
			sortable: false,
			resizable: true,
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (record: CauLacBo.IRecord) => (
				<>
					<Tooltip title='Chi tiết'>
						<Button onClick={() => handleView(record)} type='link' icon={<BookOutlined />} />
					</Tooltip>
					<Tooltip title='Chỉnh sửa'>
						<Button onClick={() => handleEdit(record)} type='link' icon={<EditOutlined />} />
					</Tooltip>
					<Tooltip title='Xóa'>
						<Popconfirm
							onConfirm={() => deleteModel(record._id, getModel)}
							title='Bạn có chắc chắn muốn xóa câu lạc bộ này?'
							placement='topLeft'
						>
							<Button danger type='link' icon={<DeleteOutlined />} />
						</Popconfirm>
					</Tooltip>
				</>
			),
		},
	];

	return (
		<TableBase
			columns={columns}
			dependencies={[page, limit]}
			modelName='quanly.caulacbo'
			title='Câu lạc bộ'
			Form={Form}
		/>
	);
};

export default CauLacBoPage;
