import { FlexRender, useTable } from "@tanstack/react-table";
import { Button, DropdownMenu, Input, toast, Typography } from "pure-raw-ui";
import { useCustomerStore } from "../../stores";
import { customerColumns, customerFeatures } from "./column";
import { SelectAllCustomers } from "./SelectCustomer";
import {
  deleteSelectedCustomers,
  setShowDeleteDialog,
  toggleCustomerSelection,
} from "../../actions/actions";
import { CaretDown, CaretUp } from "@phosphor-icons/react";

export const CustomerTable = () => {
  const customers = useCustomerStore((state) => state.customers);
  const selectedCustomerIds = useCustomerStore(
    (state) => state.selectedCustomerIds,
  );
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
        pageSize: 10,
      },
    },
  });

  return (
    <div className="space-y-4  p-3">
      {/* Table toolbar */}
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
      {selectedCustomerIds.length > 0 && (
        <div className="flex items-center gap-3">
          <Typography variant="caption">
            {selectedCustomerIds.length} customers selected{" "}
          </Typography>
          <Button
            variant="ghost"
            size="small"
            onClick={() => {
              if (selectedCustomerIds.length >= 10) {
                setShowDeleteDialog(true);
              } else {
                deleteSelectedCustomers(selectedCustomerIds);
              }
            }}
          >
            Delete
          </Button>
        </div>
      )}
      {/* Table container */}
      <div className="overflow-hidden rounded-xl border border-gray-200 bg-white">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-gray-50">
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th
                      key={header.id}
                      className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-gray-500 whitespace-nowrap"
                    >
                      {header.id === "select" ? (
                        <SelectAllCustomers
                          customerIds={table
                            .getRowModel()
                            .rows.map((row) => row.original.id)}
                        />
                      ) : (
                        <div
                          className={`flex items-center gap-2 ${
                            header.column.getCanSort()
                              ? "cursor-pointer select-none hover:text-gray-900"
                              : ""
                          }`}
                          onClick={(event) => {
                            if (!header.column.getCanSort()) return;

                            const currentSort = header.column.getIsSorted();

                            const nextSort =
                              currentSort === "asc"
                                ? "desc"
                                : currentSort === "desc"
                                  ? false
                                  : "asc";

                            header.column.getToggleSortingHandler()?.(event);

                            toast({
                              message: nextSort
                                ? `${header.column.id} sorted ${nextSort === "asc" ? "ascending" : "descending"}`
                                : `${header.column.id} sorting cleared`,
                              type: "success",
                              position: "bottom-center",
                              duration: 1000,
                            });
                          }}
                        >
                          <table.FlexRender header={header} />

                          {header.column.getIsSorted() === "asc" && (
                            <CaretUp size={16} weight="bold" />
                          )}

                          {header.column.getIsSorted() === "desc" && (
                            <CaretDown size={16} weight="bold" />
                          )}
                        </div>
                      )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>

            <tbody className="divide-y divide-gray-100">
              {table.getRowModel().rows.map((row) => {
                const isSelected = selectedCustomerIds.includes(
                  row.original.id,
                );
                return (
                  <tr
                    key={row.id}
                    onClick={() => toggleCustomerSelection(row.original.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected
                        ? "bg-blue-50 hover:bg-blue-100"
                        : "hover:bg-gray-50"
                    }`}
                  >
                    {row.getAllCells().map((cell) => (
                      <td
                        key={cell.id}
                        className="px-5 py-4 text-sm text-gray-700 whitespace-nowrap"
                      >
                        <FlexRender cell={cell} />
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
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
    </div>
  );
};
