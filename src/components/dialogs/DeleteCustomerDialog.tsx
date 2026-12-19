import { Button, Dialog, toast, Typography } from "pure-raw-ui";
import { useCustomerStore } from "../../stores";
import {
  deleteSelectedCustomers,
  setShowDeleteDialog,
} from "../../actions/actions";

export const DeleteCustomersDialog = () => {
  const showDeleteDialog = useCustomerStore((state) => state.showDeleteDialog);
  const selectedCustomerIds = useCustomerStore(
    (state) => state.selectedCustomerIds,
  );
  return (
    <Dialog open={showDeleteDialog} onOpenChange={setShowDeleteDialog}>
      <Dialog.Overlay />

      <Dialog.Content aria-labelledby="delete-customers-title">
        <Dialog.Close aria-label="Close dialog">×</Dialog.Close>

        <Typography weight="bold">Delete customers ?</Typography>

        <Typography>
          Are you sure you want to delete the selected customers? This action
          cannot be undone.
        </Typography>

        <div className="mt-6 flex justify-end gap-3">
          <Button variant="outline" onClick={() => setShowDeleteDialog(false)}>
            Cancel
          </Button>

          <Button
            variant="outline"
            onClick={() => {
              deleteSelectedCustomers(selectedCustomerIds);
              setShowDeleteDialog(false);
              toast({
                message: "Deleted the users successfully",
                type: "info",
                position: "bottom-center",
              });
            }}
          >
            Delete
          </Button>
        </div>
      </Dialog.Content>
    </Dialog>
  );
};
