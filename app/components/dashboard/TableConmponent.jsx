import React from 'react';
import { Flex, Space, Table, Tag } from 'antd';
import { ConfigProvider } from '@ant-design/charts';

const { Column } = Table;

const data = [
  {
    key: '1',
    Value: "SQL Injection",
    percent: '80%',
    count: 120,
    tags: ['High'],
  },
  {
    key: '2',
    Value: 'ICMP Request',
    percent: '20%',
    count: 76,
    address: 'London No. 1 Lake Park',
    tags: ['Low'],
  },
  {
    key: '3',
    Value: 'RCE Remote Code Execution',
    percent: '0%',
    count: 1,
    tags: ['Critical'],
  },
];
const TableComponent = () => (
  <Table size='small' pagination={false} dataSource={data} style={{ fontSize: 4, marginInline: 10 }}>
    <Column
      title="Tags"
      dataIndex="tags"
      key="tags"
      render={tags => (
        <Flex gap="small" align="center" wrap>
          {tags.map(tag => {
            const colorMap = {
              'Info': 'blue',
              'Low': 'green',
              'Medium': 'gold',
              'High': 'orange',
              'Critical': 'red',
            };
            const color = colorMap[tag] ?? 'default';  // kalau tidak ada di map, pakai default

            return (
              <Tag color={color} key={tag} style={{ fontSize: 9, padding: '0 3px', lineHeight: '14px' }}>
                {tag.toUpperCase()}
              </Tag>
            );
          })}
        </Flex>
      )}
    />
    <Column width={160} ellipsis={true} title="Value" dataIndex="Value" key="Value" />
    <Column title="%" dataIndex="percent" key="percent" />
    <Column title="count" dataIndex="count" key="count" />
  </Table>
);
export default TableComponent;