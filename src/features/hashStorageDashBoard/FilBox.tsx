import { Button, Icon, Popover, Portal } from '@chakra-ui/react';
import { CiFilter } from 'react-icons/ci';
import DateRange from '../../components/DateRange';

function FilBox() {
  return (
    <Popover.Root positioning={{ placement: 'bottom-end' }}>
      <Popover.Trigger asChild>
        <Button colorScheme={'blue'} bg={'blue.600'} borderRadius="xl">
          <Icon>
            <CiFilter />
          </Icon>
          Filter
        </Button>
      </Popover.Trigger>
      <Portal>
        <Popover.Positioner>
          <Popover.Content width={'2xs'} height={'xs'}>
            <Popover.Arrow />
            <Popover.Body>
              <DateRange />
            </Popover.Body>
          </Popover.Content>
        </Popover.Positioner>
      </Portal>
    </Popover.Root>
  );
}

export default FilBox;
