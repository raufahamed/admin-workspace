import { useTable } from "@tanstack/react-table";
import { useCustomerStore } from "../../stores";
import { customerColumns, customerFeatures } from "./column";

export const useCustomerTable = () => {
  const customers = useCustomerStore((state) => state.customers);

  return useTable({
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
};
