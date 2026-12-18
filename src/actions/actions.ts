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

export const deleteCustomer = (customerId: string) => {
  useCustomerStore.setState((prevState) => ({
    customers: prevState.customers.filter(
      (customer) => customer.id !== customerId,
    ),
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
