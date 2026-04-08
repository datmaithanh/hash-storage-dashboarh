import { Button, HStack, Icon, Input } from '@chakra-ui/react';
import { CiSearch } from 'react-icons/ci';
import FilBox from './FilBox';
import InputRecord from './InputRecord';

function SearchBox() {
  return (
    <HStack>
      <Input borderRadius="xl" border="1px solid gray" placeholder="Search..." />
      <FilBox />
      <Button colorScheme={'blue'} bg={'blue.600'} borderRadius="xl">
        <Icon>
          <CiSearch />
        </Icon>
        Search
      </Button>
      <InputRecord />
    </HStack>
  );
}

export default SearchBox;
