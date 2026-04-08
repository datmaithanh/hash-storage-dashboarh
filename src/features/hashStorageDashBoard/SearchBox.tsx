import { Button, HStack, Icon, Input } from '@chakra-ui/react';
import { CiFilter, CiSearch } from 'react-icons/ci';
import { FiPlus } from 'react-icons/fi';

function SearchBox() {
  return (
    <HStack>
      <Input borderRadius="xl" border="1px solid gray"  placeholder="Search..." />
      <Button colorScheme={'blue'} bg={'blue.600'} borderRadius="xl">
        <Icon>
          <CiFilter />
        </Icon>
        Drop Box
      </Button>
      <Button colorScheme={'blue'} bg={'blue.600'} borderRadius="xl">
        <Icon>
          <CiSearch />
        </Icon>
        Search
      </Button>
      <Button colorScheme={'blue'} bg={'blue.600'} borderRadius="xl">
        <Icon>
          <FiPlus />
        </Icon>
        Add New
      </Button>
    </HStack>
  );
}

export default SearchBox;
