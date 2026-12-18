import { FlexRender, useTable } from "@tanstack/react-table";
import { useCustomerStore } from "../../stores";
import { customerColumns, customerFeatures } from "./column";
import { Button, DropdownMenu, Input, Typography } from "pure-raw-ui";

export const CustomerTable = () => {
  const customers = useCustomerStore((state) => state.customers);

  const table = useTable({
    // 1. FEATURES
    // Tells TanStack which table capabilities we want to enable.
    // We registered sorting, filtering and pagination in customerFeatures.
    features: customerFeatures,

    // 2. DATA
    // The actual customer records that the table will work with.
    // In our project, this comes from the Zustand customer store.
    data: customers,

    // 3. COLUMNS
    // Defines which customer properties should appear as table columns.
    // The actual definitions live in customer.columns.tsx.
    columns: customerColumns,

    // 4. INITIAL STATE
    // Defines the starting state of the table when it is first created.
    // TanStack manages this state internally unless we choose controlled state.
    initialState: {
      pagination: {
        // TanStack uses zero-based indexing:
        // 0 means the first page, 1 means the second page, etc.
        pageIndex: 0,

        // Number of customer rows displayed on each page initially.
        pageSize: 20,
      },
    },
  });

  return (
    <div>
      <Typography variant="caption">
        {table.state.pagination.pageIndex + 1} of {table.getPageCount()}
      </Typography>
      <div className="w-90">
        <Input
          size="medium"
          variant="outline"
          placeholder="search here...."
          value={table.state.globalFilter ?? ""}
          onChange={(e) => table.setGlobalFilter(e.target.value)}
        />
      </div>
      <table>
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => (
                <th key={header.id}>
                  {header.isPlaceholder ? null : (
                    <div
                      className={
                        header.column.getCanSort()
                          ? "cursor-pointer select-none"
                          : ""
                      }
                      onClick={header.column.getToggleSortingHandler()}
                    >
                      <table.FlexRender header={header} />

                      {{
                        asc: " ↑",
                        desc: " ↓",
                      }[header.column.getIsSorted() as string] ?? null}
                    </div>
                  )}
                </th>
              ))}
            </tr>
          ))}
        </thead>
        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getAllCells().map((cell) => (
                <td key={cell.id}>
                  <FlexRender cell={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {/* pagination button */}
      <div className="flex items-center gap-1 mt-4">
        <Button
          size="small"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          previous
        </Button>
        <Button
          size="small"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          next
        </Button>
        <DropdownMenu>
          <DropdownMenu.Trigger size="small" variant="outline">
            Show {table.state.pagination.pageSize}
          </DropdownMenu.Trigger>

          <DropdownMenu.Content>
            {[20, 50, 100].map((size) => (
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
