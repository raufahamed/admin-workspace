import { FlexRender } from "@tanstack/react-table";
import type { useCustomerTable } from "./useCustomer";
import { useCustomerStore } from "../../stores";
import { toggleCustomerSelection } from "../../actions/actions";

type CustomerTableBodyProps = {
  table: ReturnType<typeof useCustomerTable>;
};

export const CustomerTableBody = ({ table }: CustomerTableBodyProps) => {
  const selectedCustomerIds = useCustomerStore(
    (state) => state.selectedCustomerIds,
  );

  return (
    <tbody className="divide-y divide-gray-100">
      {table.getRowModel().rows.map((row) => {
        const isSelected = selectedCustomerIds.includes(row.original.id);

        return (
          <tr
            key={row.id}
            onClick={() => toggleCustomerSelection(row.original.id)}
            className={`cursor-pointer transition-colors ${
              isSelected ? "bg-blue-50 hover:bg-blue-100" : "hover:bg-gray-50"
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
  );
};
