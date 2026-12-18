import {
  createColumnHelper,
  createSortedRowModel,
  tableFeatures,
  sortFns,
  rowSortingFeature,
  rowPaginationFeature,
  createPaginatedRowModel,
  createFilteredRowModel,
  filterFn_includesString,
  columnFilteringFeature,
  globalFilteringFeature,
} from "@tanstack/react-table";

import type { Customer } from "../../types";

// Defines which TanStack Table features our customer table supports.
// We register only the features that we currently need.
export const customerFeatures = tableFeatures({
  // Enables sorting when users click column headers.
  rowSortingFeature,

  // Creates the sorted rows based on the selected column and direction.
  sortedRowModel: createSortedRowModel(),

  // Provides built-in sorting functions (ascending, descending, etc.).
  sortFns,

  // Enables pagination so customers are displayed in separate pages.
  rowPaginationFeature,

  // Creates the row model containing only the rows for the current page.
  paginatedRowModel: createPaginatedRowModel(),

  // Enables filtering individual columns.
  columnFilteringFeature,

  // Enables searching across multiple columns using one search value.
  globalFilteringFeature,

  // Creates the filtered row model based on active filters.
  filteredRowModel: createFilteredRowModel(),

  // Registers the default string-matching filter function.
  filterFns: {
    includesString: filterFn_includesString,
  },
});

// Creates a helper that generates type-safe column definitions.
// Customer tells TypeScript which properties are available in each column.
const columnHelper = createColumnHelper<typeof customerFeatures, Customer>();

// Defines which customer properties appear as columns in our table.
export const customerColumns = columnHelper.columns([
  columnHelper.accessor("name", {
    // Property used to retrieve customer.name.
    // header is the label displayed in the table.
    header: "Name",
  }),

  columnHelper.accessor("email", {
    header: "Email",
  }),

  columnHelper.accessor("phone", {
    header: "Phone",
  }),

  columnHelper.accessor("company", {
    header: "Company",
  }),

  columnHelper.accessor("status", {
    header: "Status",
  }),

  columnHelper.accessor("createdAt", {
    header: "Joined_At",
  }),
]);
