import { ToastContainer } from "pure-raw-ui";
import "./App.css";
import { CustomerTable } from "./components/customers/customerTable";
import { DeleteCustomersDialog } from "./components/dialogs/DeleteCustomerDialog";
import { AddCustomerDialog } from "./components/dialogs/AddCustomerDialog";

function App() {
  return (
    <div className="min-h-screen w-full flex items-center">
      <CustomerTable />
      <DeleteCustomersDialog />
      <AddCustomerDialog />
      <ToastContainer />
    </div>
  );
}

export default App;
