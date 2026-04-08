import { Button, Dialog, Field, Icon, Input, Portal, Stack } from '@chakra-ui/react';
import { FiPlus } from 'react-icons/fi';

function InputRecord() {
  return (
    <Dialog.Root >
      <Dialog.Trigger asChild>
        <Button colorScheme={'blue'} bg={'blue.600'} borderRadius="xl">
          <Icon>
            <FiPlus />
          </Icon>
          Add Record
        </Button>
      </Dialog.Trigger>
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>Add new record</Dialog.Title>
            </Dialog.Header>
            <Dialog.Body pb="4">
              <Stack gap="4">
                <Field.Root>
                  <Field.Label>Input</Field.Label>
                  <Input placeholder="Input" />
                </Field.Root>
              </Stack>
            </Dialog.Body>
            <Dialog.Footer>
              <Dialog.ActionTrigger asChild>
                <Button colorScheme={'blue'} bg={'red.600'} borderRadius="xl">
                  Cancel
                </Button>
              </Dialog.ActionTrigger>
              <Button colorScheme={'blue'} bg={'blue.600'} borderRadius="xl">
                Add Record
              </Button>
            </Dialog.Footer>
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}

export default InputRecord;
