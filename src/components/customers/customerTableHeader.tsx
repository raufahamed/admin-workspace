import { toast } from "pure-raw-ui";
import { SelectAllCustomers } from "./SelectCustomer";
import type { useCustomerTable } from "./useCustomer";
import { CaretDown, CaretUp } from "@phosphor-icons/react";

type CustomerTableHeaderProps = {
  table: ReturnType<typeof useCustomerTable>;
};

export const CustomerTableHeader = ({ table }: CustomerTableHeaderProps) => {
  return (
    <thead className="bg-gray-50">
      {table.getHeaderGroups().map((headerGroup) => (
        <tr key={headerGroup.id}>
          {headerGroup.headers.map((header) => (
            <th
              key={header.id}
              className="whitespace-nowrap px-5 py-3.5 text-xs font-semibold uppercase tracking-wide text-gray-500"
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
                        ? `${header.column.id} sorted ${
                            nextSort === "asc" ? "ascending" : "descending"
                          }`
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
  );
};
