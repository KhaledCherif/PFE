import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
} from "@mui/material";
import { baseUrl } from "../../../../constant";
import axios from "axios";
import { useAuth } from "../../../context/AuthContext";

interface DeleteUserDialogProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  fetchUsers: () => void;
  currentUser: any | null;
}

const DeleteUserDialog: React.FC<DeleteUserDialogProps> = ({
  open,
  setOpen,
  fetchUsers,
  currentUser,
}) => {
  const { auth } = useAuth();

  const handleDelete = async () => {
    if (currentUser) {
      await axios.delete(`${baseUrl}/user/${currentUser._id}`, {
        headers: {
          Authorization: `Bearer ${auth.token}`,
        },
      });
      fetchUsers();
      setOpen(false);
    }
  };

  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      fullWidth={true}
      sx={{ ".MuiPaper-root": { borderRadius: "10px" } }}
    >
      <DialogTitle>Delete User</DialogTitle>
      <DialogContent>
        <Typography variant="body1">
          Are you sure you want to delete the user{" "}
          <strong>{currentUser?.name}</strong>?
        </Typography>
        <Typography variant="caption" sx={{ color: "red" }}>
          This action cannot be undone.
        </Typography>
      </DialogContent>
      <DialogActions>
        <Button
          variant="outlined"
          sx={{ borderRadius: "10px" }}
          onClick={() => setOpen(false)}
          color="primary"
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          sx={{ borderRadius: "10px" }}
          onClick={handleDelete}
          color="error"
        >
          Delete
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default DeleteUserDialog;
