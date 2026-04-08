import { Box, ButtonGroup, IconButton, Pagination } from '@chakra-ui/react';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';

function PaginationComponents({ count, pageSize }: { count: number; pageSize: number }) {
  return (
    <Box>
      <Pagination.Root count={count} pageSize={pageSize} defaultPage={1}>
        <ButtonGroup variant="ghost" size="sm">
          <Pagination.PrevTrigger asChild>
            <IconButton>
              <LuChevronLeft />
            </IconButton>
          </Pagination.PrevTrigger>

          <Pagination.Items render={page => <IconButton variant={{ base: 'ghost', _selected: 'outline' }}>{page.value}</IconButton>} />

          <Pagination.NextTrigger asChild>
            <IconButton>
              <LuChevronRight />
            </IconButton>
          </Pagination.NextTrigger>
        </ButtonGroup>
      </Pagination.Root>
    </Box>
  );
}

export default PaginationComponents;
