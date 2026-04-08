import { Table } from '@chakra-ui/react';
import type { HashStorageItem, TableHashDashboardProps } from './type';

function TableHashDashboard({ items }: TableHashDashboardProps) {
  return (
    <Table.Root size="sm">
      <Table.Header>
        <Table.Row>
          <Table.ColumnHeader fontSize={'md'} color={'gray.700'}>
            ID
          </Table.ColumnHeader>
          <Table.ColumnHeader fontSize={'md'} color={'gray.700'}>
            Input
          </Table.ColumnHeader>
          <Table.ColumnHeader fontSize={'md'} color={'gray.700'}>
            Hash
          </Table.ColumnHeader>
          <Table.ColumnHeader fontSize={'md'} color={'gray.700'} textAlign="end">
            Timestamp
          </Table.ColumnHeader>
          <Table.ColumnHeader fontSize={'md'} color={'gray.700'} textAlign="end">
            Status
          </Table.ColumnHeader>
        </Table.Row>
      </Table.Header>
      <Table.Body>
        {items.map(item => (
          <Table.Row key={item.id}>
            <Table.Cell color={'gray.600'}>{item.id}</Table.Cell>
            <Table.Cell color={'gray.600'}>{item.input}</Table.Cell>
            <Table.Cell color={'gray.600'}>{item.hash}</Table.Cell>
            <Table.Cell textAlign="end" color={'gray.600'}>
              {item.timestamp}
            </Table.Cell>
            <Table.Cell textAlign="end" color={'gray.600'}>
              {item.status}
            </Table.Cell>
          </Table.Row>
        ))}
      </Table.Body>
    </Table.Root>
  );
}

export default TableHashDashboard;

export const itemsHashStorage: HashStorageItem[] = [
  {
    id: 1,
    input: 'Laptop',
    hash: '0x1830d85b01ce85ff2473ae654fb25deba707b80d43031249d203181f91218142341',
    timestamp: '2023-01-01',
    status: 'SUCCESS'
  },
  {
    id: 2,
    input: 'Coffee Maker',
    hash: '0x4567890123456789012345678901234567890123456789012345678901234567',
    timestamp: '2023-01-02',
    status: 'PENDING'
  },
  {
    id: 3,
    input: 'Desk Chair',
    hash: '0x7890123456789012345678901234567890123456789012345678901234567890',
    timestamp: '2023-01-03',
    status: 'ERROR'
  },
  {
    id: 4,
    input: 'Smartphone',
    hash: '0x0123456789012345678901234567890123456789012345678901234567890123',
    timestamp: '2023-01-04',
    status: 'SUCCESS'
  },
  {
    id: 5,
    input: 'Headphones',
    hash: '0x3456789012345678901234567890123456789012345678901234567890123456',
    timestamp: '2023-01-05',
    status: 'PENDING'
  },
  {
    id: 6,
    input: 'Pen',
    hash: '0x6789012345678901234567890123456789012345678901234567890123456789',
    timestamp: '2023-01-01',
    status: 'SUCCESS'
  },
  {
    id: 7,
    input: 'Notebook',
    hash: '0x9012345678901234567890123456789012345678901234567890123456789012',
    timestamp: '2023-01-02',
    status: 'PENDING'
  },
  {
    id: 8,
    input: 'Desk',
    hash: '0x2345678901234567890123456789012345678901234567890123456789012345',
    timestamp: '2023-01-03',
    status: 'ERROR'
  },
  {
    id: 9,
    input: 'Backpack',
    hash: '0x5678901234567890123456789012345678901234567890123456789012345678',
    timestamp: '2023-01-04',
    status: 'SUCCESS'
  },
  {
    id: 10,
    input: 'Headphones',
    hash: '0x8901234567890123456789012345678901234567890123456789012345678901',
    timestamp: '2023-01-05',
    status: 'PENDING'
  },
  {
    id: 11,
    input: 'Laptop',
    hash: '0x1234567890123456789012345678901234567890123456789012345678901234',
    timestamp: '2023-01-01',
    status: 'SUCCESS'
  },
  {
    id: 12,
    input: 'Coffee Maker',
    hash: '0x4567890123456789012345678901234567890123456789012345678901234567',
    timestamp: '2023-01-02',
    status: 'PENDING'
  },
  {
    id: 13,
    input: 'Desk Chair',
    hash: '0x7890123456789012345678901234567890123456789012345678901234567890',
    timestamp: '2023-01-03',
    status: 'ERROR'
  },
  {
    id: 14,
    input: 'Smartphone',
    hash: '0x0123456789012345678901234567890123456789012345678901234567890123',
    timestamp: '2023-01-04',
    status: 'SUCCESS'
  },
  {
    id: 15,
    input: 'Headphones',
    hash: '0x3456789012345678901234567890123456789012345678901234567890123456',
    timestamp: '2023-01-05',
    status: 'PENDING'
  }
];
