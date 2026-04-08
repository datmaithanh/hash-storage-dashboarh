import { Box, Button } from '@chakra-ui/react';
import './App.css';
import SearchBox from './features/hashStorageDashBoard/SearchBox';
import TableHashDashboard, { itemsHashStorage } from './features/hashStorageDashBoard/TableHashDashboard';
import PaginationComponents from './components/PaginationComponents';
import SelectBoxRecord from './features/hashStorageDashBoard/SelectBoxRecord';
import { useState } from 'react';

function App() {
  const [page, setPage] = useState(1);
  const pageSize = 12;

  const start = (page - 1) * pageSize;
  const end = start + pageSize;

  const paginatedItems = itemsHashStorage.slice(start, end);
  return (
    <>
      <Box w={'90%'} mx={'auto'}>
        <Box fontSize={'3xl'} color={'gray.700'} fontWeight={'bold'} pt={4} pb={2}>
          Hash Storage Dashboard
        </Box>
        <Box my={4}>
          <SearchBox />
        </Box>
        <Box my={4} minHeight={'50vh'}>
          <TableHashDashboard items={paginatedItems} />
        </Box>
        <Box my={4} display="flex" alignItems="center">
          <Box display="flex">
            <SelectBoxRecord />
            <Button ml={2} colorScheme={'blue'} bg={'blue.600'} borderRadius="xl" alignSelf={'end'}>
              Records
            </Button>
          </Box>

          <Box flex={1} display="flex" justifyContent="center">
            <PaginationComponents count={itemsHashStorage.length} pageSize={pageSize} page={page} onChange={setPage} />
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default App;
