import { Box, Button } from '@chakra-ui/react';
import './App.css';
import SearchBox from './features/hashStorageDashBoard/SearchBox';
import TableHashDashboard, { itemsHashStorage } from './features/hashStorageDashBoard/TableHashDashboard';
import PaginationComponents from './components/PaginationComponents';
import SelectBoxRecord from './features/hashStorageDashBoard/SelectBoxRecord';

function App() {
  return (
    <>
      <Box w={'90%'} mx={'auto'}>
        <Box fontSize={'3xl'} color={'gray.700'} fontWeight={'bold'} pt={4} pb={2}>
          Hash Storage Dashboard
        </Box>
        <Box my={4}>
          <SearchBox />
        </Box>
        <Box my={4}>
          <TableHashDashboard items={itemsHashStorage} />
        </Box>
        <Box my={4} display="flex" alignItems="center">
          <Box display="flex">
            <SelectBoxRecord />
            <Button ml={2} colorScheme={'blue'} bg={'blue.600'} borderRadius="xl" alignSelf={"end"}>
              Records
            </Button>
          </Box>

          <Box flex={1} display="flex" justifyContent="center">
            <PaginationComponents count={itemsHashStorage.length} pageSize={15} />
          </Box>
        </Box>
      </Box>
    </>
  );
}

export default App;
