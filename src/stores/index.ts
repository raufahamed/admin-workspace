import { create } from "zustand";
import { devtools, persist } from "zustand/middleware";

import type { Customer } from "../types";

interface ICustomerStore {
  customers: Customer[];
  selectedCustomerIds: string[];
  showDeleteDialog: boolean;
  showAddCustomerDialog: boolean;
}

export const useCustomerStore = create<ICustomerStore>()(
  devtools(
    persist(
      (): ICustomerStore => ({
        customers: [],
        selectedCustomerIds: [],
        showDeleteDialog: false,
        showAddCustomerDialog: false,
      }),
      {
        name: "customer-storage",

        partialize: (state) => ({
          customers: state.customers,
          selectedCustomerIds: state.selectedCustomerIds,
        }),
      },
    ),
    {
      name: "Customer Store",
    },
  ),
);
