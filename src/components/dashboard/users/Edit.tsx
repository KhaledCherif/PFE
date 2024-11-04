import { Dialog, DialogTitle, DialogContent } from "@mui/material";
import { baseUrl } from "../../../../constant";
import axios from "axios";
import { useAuth } from "../../../context/AuthContext";
import UserForm from "../../forms/UserForm";

interface EditUserDialogProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    fetchUsers: () => void;
    currentUser: any | null;
}

const EditUserDialog: React.FC<EditUserDialogProps> = ({
    open,
    setOpen,
    fetchUsers,
    currentUser,
}) => {
    const { auth } = useAuth();

    const onSubmit = async (values: any) => {
        const { name, prename, email, role, isActive } = values;
        await axios.put(
            `${baseUrl}/user/${currentUser?._id}`,
            {
                name,
                prename,
                email,
                role,
                isActive,
            },
            {
                headers: {
                    Authorization: `Bearer ${auth.token}`,
                },
            }
        );
        fetchUsers();
        setOpen(false);
    };

    return (
        <Dialog
            open={open}
            onClose={() => setOpen(false)}
            fullWidth={true}
            sx={{ ".MuiPaper-root": { borderRadius: "10px" } }}
        >
            <DialogTitle>Edit User</DialogTitle>
            <DialogContent>
                <UserForm
                    onSubmit={onSubmit}
                    mode="edit"
                    currentUser={currentUser}
                />
            </DialogContent>
        </Dialog>
    );
};

export default EditUserDialog;
