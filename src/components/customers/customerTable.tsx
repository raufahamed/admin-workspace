import { Button, Typography } from "pure-raw-ui";
import { useCustomerStore } from "../../stores";
import {
  deleteSelectedCustomers,
  setShowDeleteDialog,
} from "../../actions/actions";
import { useCustomerTable } from "./useCustomer";
import { Pagination } from "./pagination";
import { CustomerTableHeader } from "./customerTableHeader";
import { CustomerTableBody } from "./customerTableBody";
import { TableToolbar } from "./TableToolbar";

export const CustomerTable = () => {
  const selectedCustomerIds = useCustomerStore(
    (state) => state.selectedCustomerIds,
  );

  const table = useCustomerTable();

  return (
    <div className="space-y-4  p-3">
      {/* Table toolbar */}
      <TableToolbar table={table} />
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
            <CustomerTableHeader table={table} />

            <CustomerTableBody table={table} />
          </table>
        </div>
      </div>

      {/* Pagination */}
      <Pagination table={table} />
    </div>
  );
};
