import { Dialog, TextField, Button, Typography } from "pure-raw-ui";
import { useCustomerStore } from "../../stores";
import { setAddCustomerDialog } from "../../actions/actions";
import { XIcon } from "@phosphor-icons/react";
import { useState, type FormEvent } from "react";
import type { Status } from "../../types";

type FormErrors = {
  name?: string;
  companyName?: string;
  email?: string;
  phone?: string;
};

export const AddCustomerDialog = () => {
  const showAddCustomerDialog = useCustomerStore(
    (state) => state.showAddCustomerDialog,
  );

  const [name, setName] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [status, setStatus] = useState<Status>("active");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});

  const resetForm = () => {
    setName("");
    setCompanyName("");
    setStatus("active");
    setEmail("");
    setPhone("");
    setErrors({});
  };

  const handleDialogChange = (open: boolean) => {
    setAddCustomerDialog(open);

    if (!open) {
      resetForm();
    }
  };

  const validateForm = () => {
    const newErrors: FormErrors = {};

    if (!name.trim()) {
      newErrors.name = "Customer name is required";
    }

    if (!companyName.trim()) {
      newErrors.companyName = "Company name is required";
    }

    if (!email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      newErrors.email = "Please enter a valid email address";
    }

    if (!phone.trim()) {
      newErrors.phone = "Phone number is required";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!validateForm()) return;

    // We'll connect the Zustand add-customer action next.
  };

  const handleFieldChange = (
    field: keyof FormErrors,
    value: string,
    setter: (value: string) => void,
  ) => {
    setter(value);

    setErrors((prev) => ({
      ...prev,
      [field]: undefined,
    }));
  };

  return (
    <Dialog open={showAddCustomerDialog} onOpenChange={handleDialogChange}>
      <Dialog.Overlay />

      <Dialog.Content>
        <Dialog.Close>
          <XIcon size={16} />
        </Dialog.Close>

        <div className="mb-4">
          <Typography weight="bold">Add New Customer</Typography>

          <Typography variant="caption">
            Enter the customer's details to add them to your customer list.
          </Typography>
        </div>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <TextField
            label="Customer name"
            value={name}
            onChange={(e) => handleFieldChange("name", e.target.value, setName)}
            error={errors.name ?? ""}
          />

          <TextField
            label="Company name"
            value={companyName}
            onChange={(e) =>
              handleFieldChange("companyName", e.target.value, setCompanyName)
            }
            error={errors.companyName ?? ""}
          />

          <TextField
            label="Customer email"
            value={email}
            onChange={(e) =>
              handleFieldChange("email", e.target.value, setEmail)
            }
            error={errors.email ?? ""}
          />

          <TextField
            label="Phone number"
            value={phone}
            onChange={(e) =>
              handleFieldChange("phone", e.target.value, setPhone)
            }
            error={errors.phone ?? ""}
          />

          <div className="flex flex-col gap-2">
            <label htmlFor="customer-status" className="text-sm font-medium">
              Customer status
            </label>

            <select
              id="customer-status"
              value={status}
              onChange={(e) => setStatus(e.target.value as Status)}
              className="w-full rounded-lg border border-gray-300 bg-white px-3 py-3 text-sm outline-none focus:border-indigo-500"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="pending">Pending</option>
            </select>
          </div>

          <Button type="submit">Add Customer</Button>
        </form>
      </Dialog.Content>
    </Dialog>
  );
};
