import { Checkbox } from "pure-raw-ui";
import {
  toggleAllCustomersSelection,
  toggleCustomerSelection,
} from "../../actions/actions";
import { useCustomerStore } from "../../stores";

interface SelectCustomerSelection {
  customerId: string;
}

export const SelectCustomerSelection = ({
  customerId,
}: SelectCustomerSelection) => {
  const isSelected = useCustomerStore(
    (state) => state.selectedCustomerIds,
  ).includes(customerId);

  return (
    <div onClick={(e) => e.stopPropagation()}>
      <Checkbox
        checked={isSelected}
        onChange={() => toggleCustomerSelection(customerId)}
      />
    </div>
  );
};

type CustomerSelectAllProps = {
  customerIds: string[];
};

export const SelectAllCustomers = ({ customerIds }: CustomerSelectAllProps) => {
  const selectedCustomerIds = useCustomerStore(
    (state) => state.selectedCustomerIds,
  );

  const allSelected =
    customerIds.length > 0 &&
    customerIds.every((id) => selectedCustomerIds.includes(id));

  const indeterminate =
    customerIds.some((id) => selectedCustomerIds.includes(id)) && !allSelected;

  return (
    <Checkbox
      checked={allSelected}
      indeterminate={indeterminate}
      onChange={() => toggleAllCustomersSelection(customerIds)}
    />
  );
};
