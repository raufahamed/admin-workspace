import { Button, DropdownMenu, Typography } from "pure-raw-ui";
import type { useCustomerTable } from "./useCustomer";

interface PaginationProps {
  table: ReturnType<typeof useCustomerTable>;
}

export const Pagination = (props: PaginationProps) => {
  const { table } = props;
  return (
    <div className="flex items-center justify-between">
      <Typography variant="caption">
        Showing {table.getRowModel().rows.length} customers
      </Typography>

      <div className="flex items-center gap-2">
        <Button
          size="small"
          variant="outline"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Previous
        </Button>

        <Button
          size="small"
          variant="outline"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
        </Button>

        <DropdownMenu>
          <DropdownMenu.Trigger size="small" variant="outline">
            {table.state.pagination.pageSize} rows
          </DropdownMenu.Trigger>

          <DropdownMenu.Content>
            {[10, 20, 50, 100].map((size) => (
              <DropdownMenu.Item
                key={size}
                onSelect={() => table.setPageSize(size)}
              >
                {size} rows
              </DropdownMenu.Item>
            ))}
          </DropdownMenu.Content>
        </DropdownMenu>
      </div>
    </div>
  );
};
