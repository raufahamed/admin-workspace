import { customerData } from "../data/customer.mock";
import { useCustomerStore } from "../stores";
import type { Customer } from "../types";

export const initializeCustomers = () => {
  useCustomerStore.setState({
    customers: customerData,
  });
};

export const addCustomers = (customer: Customer) => {
  useCustomerStore.setState((prevState) => ({
    customers: [...prevState.customers, customer],
  }));
};

export const updateCustomer = (
  customerId: string,
  updates: Partial<Customer>,
) => {
  useCustomerStore.setState((prevState) => ({
    customers: prevState.customers.map((customer) =>
      customer.id === customerId ? { ...customer, ...updates } : customer,
    ),
  }));
};

export const deleteSelectedCustomers = (customerIds: string[]) => {
  useCustomerStore.setState((prevState) => ({
    customers: prevState.customers.filter(
      (customer) => !customerIds.includes(customer.id),
    ),
    selectedCustomerIds: [],
  }));
};

export const toggleCustomerSelection = (customerId: string) => {
  useCustomerStore.setState((prevState) => ({
    selectedCustomerIds: prevState.selectedCustomerIds.includes(customerId)
      ? prevState.selectedCustomerIds.filter((id) => id !== customerId)
      : [...prevState.selectedCustomerIds, customerId],
  }));
};

export const clearSelection = () => {
  useCustomerStore.setState({
    selectedCustomerIds: [],
  });
};

export const toggleAllCustomersSelection = (customerIds: string[]) => {
  useCustomerStore.setState((prevState) => {
    const allSelected = customerIds.every((id) =>
      prevState.selectedCustomerIds.includes(id),
    );

    return {
      selectedCustomerIds: allSelected
        ? prevState.selectedCustomerIds.filter(
            (id) => !customerIds.includes(id),
          )
        : [...new Set([...prevState.selectedCustomerIds, ...customerIds])],
    };
  });
};

export const setShowDeleteDialog = (show: boolean) => {
  useCustomerStore.setState({
    showDeleteDialog: show,
  });
};

export const setAddCustomerDialog = (show: boolean) => {
  useCustomerStore.setState({
    showAddCustomerDialog: show,
  });
};
