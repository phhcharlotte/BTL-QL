import TableBase from '@/components/Table';
import { type IColumn } from '@/components/Table/typing';
import { BookOutlined, DeleteOutlined, EditOutlined } from '@ant-design/icons';
import { Button, Popconfirm, Tooltip } from 'antd';
import { useModel } from 'umi';
import Form from './components/Form';

const CauLacBoPage = () => {
	const { getModel, page, limit, deleteModel, handleEdit, handleView } = useModel('quanly.thanhvien');

	const roleMap: Record<string, string> = {
		TRUONG_BAN: 'Trưởng ban',
		PHO_TRUONG_BAN: 'Phó trưởng ban',
	};

	const columns: IColumn<ThanhVien.IRecord>[] = [
		{
			title: 'Họ Tên',
			dataIndex: 'hoTen',
			width: 80,
			filterType: 'string',
			sortable: true,
			resizable: true,
		},
		{
			title: 'MSSV',
			dataIndex: 'maSinhVien',
			width: 250,
			minWidth: 150,
			maxWidth: 600,
			filterType: 'string',
			sortable: false,
			resizable: true,
		},
		{
			title: 'Email',
			align: 'center',
			width: 100,
			filterType: 'string',
			sortable: false,
			resizable: true,
		},
		{
			title: 'Câu lạc bộ',
			dataIndex: ['cauLacBo', 'ten'],
			align: 'center',
			width: 100,
			filterType: 'string',
			sortable: false,
			resizable: true,
		},
		{
			title: 'Ban',
			align: 'center',
			width: 100,
			filterType: 'string',
			sortable: false,
			resizable: true,
		},
		{
			title: 'Vai trò',
			dataIndex: 'danhSachBanBoPhan',
			align: 'center',
			width: 100,
			filterType: 'string',
			sortable: false,
			resizable: true,
			render: (record) => roleMap[record?.[0]?.vaiTroThanhVienBanBoPhan] || '-',
		},
		{
			title: 'Thao tác',
			align: 'center',
			width: 90,
			fixed: 'right',
			render: (record: ThanhVien.IRecord) => (
				<>
					<Tooltip title='Chi tiết'>
						<Button
							onClick={() => {
								handleView(record);
								console.log(record);
							}}
							type='link'
							icon={<BookOutlined />}
						/>
					</Tooltip>
					<Tooltip title='Chỉnh sửa'>
						<Button onClick={() => handleEdit(record)} type='link' icon={<EditOutlined />} />
					</Tooltip>
					<Tooltip title='Xóa'>
						<Popconfirm
							onConfirm={() => deleteModel(record._id, getModel)}
							title='Bạn có chắc chắn muốn xóa thành viên này?'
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
			modelName='quanly.thanhvien'
			title='Thành viên'
			Form={Form}
		/>
	);
};

export default CauLacBoPage;
