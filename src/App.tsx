import { ToastContainer } from "pure-raw-ui";
import "./App.css";
import { CustomerTable } from "./components/customers/customerTable";
import { DeleteCustomersDialog } from "./components/dialogs/DeleteCustomerDialog";

function App() {
  return (
    <div className="min-h-screen w-full flex items-center">
      <CustomerTable />
      <DeleteCustomersDialog />
      <ToastContainer />
    </div>
  );
}

export default App;
