import { Input, Typography } from "pure-raw-ui";
import type { useCustomerTable } from "./useCustomer";

type TableToolbarProps = {
  table: ReturnType<typeof useCustomerTable>;
};

export const TableToolbar = ({ table }: TableToolbarProps) => {
  return (
    <div className="flex items-center justify-between mt-2">
      <Typography variant="caption">
        Page {table.state.pagination.pageIndex + 1} of {table.getPageCount()}
      </Typography>

      <div className="w-80">
        <Input
          size="medium"
          variant="outline"
          placeholder="Search customers..."
          value={table.state.globalFilter ?? ""}
          onChange={(e) => table.setGlobalFilter(e.target.value)}
        />
      </div>
    </div>
  );
};
