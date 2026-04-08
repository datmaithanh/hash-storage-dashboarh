export type HashStorageItem = {
  id: number;
  input: string;
  hash: string;
  timestamp: string;
  status: 'SUCCESS' | 'PENDING' | 'ERROR';
};

export type TableHashDashboardProps = {
  items: HashStorageItem[];
};
