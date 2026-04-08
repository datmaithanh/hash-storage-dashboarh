import { ButtonGroup, IconButton, Pagination } from '@chakra-ui/react';
import { LuChevronLeft, LuChevronRight } from 'react-icons/lu';

function PaginationComponents({
  count,
  pageSize,
  page,
  onChange
}: {
  count: number;
  pageSize: number;
  page: number;
  onChange: (page: number) => void;
}) {
  return (
    <Pagination.Root count={count} pageSize={pageSize} page={page} onPageChange={e => onChange(e.page)}>
      <ButtonGroup variant="ghost" size="sm">
        <Pagination.PrevTrigger asChild>
          <IconButton>
            <LuChevronLeft />
          </IconButton>
        </Pagination.PrevTrigger>

        <Pagination.Items
          render={p => (
            <IconButton variant={p.value === page ? 'outline' : 'ghost'} onClick={() => onChange(p.value)}>
              {p.value}
            </IconButton>
          )}
        />

        <Pagination.NextTrigger asChild>
          <IconButton>
            <LuChevronRight />
          </IconButton>
        </Pagination.NextTrigger>
      </ButtonGroup>
    </Pagination.Root>
  );
}

export default PaginationComponents;
