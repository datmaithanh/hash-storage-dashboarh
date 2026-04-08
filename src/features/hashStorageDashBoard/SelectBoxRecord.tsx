import { createListCollection, Portal, Select, Stack } from '@chakra-ui/react';

function SelectBoxRecord() {
  return (
    <Select.Root collection={records} size="sm" width="220px" defaultValue={['100']}>
      <Select.HiddenSelect />
      <Select.Label>Records</Select.Label>
      <Select.Control>
        <Select.Trigger>
          <Select.ValueText placeholder="Select records" />
        </Select.Trigger>
        <Select.IndicatorGroup>
          <Select.Indicator />
        </Select.IndicatorGroup>
      </Select.Control>
      <Portal>
        <Select.Positioner>
          <Select.Content>
            {records.items.map(record => (
              <Select.Item item={record} key={record.value}>
                <Stack gap="0">
                  <Select.ItemText>{record.label}</Select.ItemText>
                </Stack>
                <Select.ItemIndicator />
              </Select.Item>
            ))}
          </Select.Content>
        </Select.Positioner>
      </Portal>
    </Select.Root>
  );
}

export default SelectBoxRecord;

const records = createListCollection({
  items: [
    {
      label: 100,
      value: '100'
    },
    {
      label: 1000,
      value: '1000'
    },
    {
      label: 10000,
      value: '10000'
    },
    {
      label: 100000,
      value: '100000'
    }
  ]
});
