import React, { memo, useEffect, useState } from 'react';
import { Button, Popconfirm, Table } from 'antd';
import Search from 'antd/es/input/Search';
import { DeleteOutlined, EditOutlined } from '@ant-design/icons';

type Props = {
    columns: any[],
    isLoading: boolean,
    items: any,
    rowClassName?: ((_?: any)=> string) | string,
    onEdit?: (_data?: any)=> void,
    onDelete?: (_data?: any)=> void,
    isPaginationHidden?: boolean,
}

const AdminTable = memo(({
  items, columns, isLoading, rowClassName, onEdit, onDelete, isPaginationHidden,
}: Props) => {
  const [filteredData, setFilteredData] = useState(items);

  const tableColumns = (onEdit || onDelete) ? [...columns, {
    title: 'actions',
    dataIndex: 'actions',
    className: 'flex justify-end',
    key: 'actions',
    render: (_, data) => (
      <div className="flex gap-2 justify-end">
        {!!onEdit
            && (
            <Button
              type="primary"
              onClick={() => {
                onEdit(data);
              }}
              size="small"
            >
              <EditOutlined />
            </Button>
            )}
        {!!onDelete
            && (
            <Popconfirm
              onConfirm={() => {
                onDelete(data);
              }}
              cancelText="Отмена"
              title="Вы хотите удалить элемент?"
            >
              <Button
                className="!border-red-500"
                size="small"
              >
                <DeleteOutlined style={{ color: 'red' }} />
              </Button>
            </Popconfirm>

            )}
      </div>
    ),
  }]
    : columns;

  const handleSearch = (value) => {
    const filtered = items.filter((item) => Object.keys(item).some((key) => {
      if (key === 'key') return false;

      const itemValue = String(item[key]).toLowerCase();
      return itemValue.includes(value.toLowerCase());
    }));

    if (value === '') {
      setFilteredData(items);
    } else {
      setFilteredData(filtered);
    }
  };

  useEffect(() => {
    setFilteredData(items);
  }, [items]);

  return (
    <div>
      <Search
        placeholder="Поиск по всем столбцам"
        allowClear
        enterButton="Поиск"
        size="small"
        onSearch={handleSearch}
        onChange={(e) => {
          handleSearch(e.target.value);
        }}
        style={{ marginBottom: 16 }}
      />
      <Table
        scroll={{ x: true }}
        rowClassName={rowClassName}
        dataSource={filteredData}
        columns={tableColumns}
        loading={isLoading}
        pagination={{
          showSizeChanger: true,
          position: isPaginationHidden ? ['none', 'none'] : undefined,
        }}
      />
    </div>
  );
});

export default AdminTable;
