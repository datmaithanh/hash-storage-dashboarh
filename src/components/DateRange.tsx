import { Box, Button, DatePicker } from '@chakra-ui/react';
import type { DateValue } from '@internationalized/date';
import { useState } from 'react';

function DateRange() {
  const [range, setRange] = useState<DateValue[]>([]);

  return (
    <Box>
      <DatePicker.Root
        selectionMode="range"
        inline
        width="fit-content"
        height={"2xs"}
        value={range}
        onValueChange={e => {
          setRange(e.value ?? []);
        }}>
        <DatePicker.Content unstyled transform="scale(0.8)" transformOrigin="top left">
          <DatePicker.View view="day">
            <DatePicker.Header />
            <DatePicker.DayTable />
          </DatePicker.View>
          <DatePicker.View view="month">
            <DatePicker.Header />
            <DatePicker.MonthTable />
          </DatePicker.View>
          <DatePicker.View view="year">
            <DatePicker.Header />
            <DatePicker.YearTable />
          </DatePicker.View>
        </DatePicker.Content>
      </DatePicker.Root>
      <Box>
        <Button onClick={() => setRange([])} colorScheme="red" size="xs">
          Clear Dates
        </Button>
        
      </Box>
    </Box>
  );
}

export default DateRange;
