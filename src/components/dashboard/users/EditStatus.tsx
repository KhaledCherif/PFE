import { Dialog, DialogTitle, DialogContent } from "@mui/material";
import { baseUrl } from "../../../../constant";
import axios from "axios";
import { useAuth } from "../../../context/AuthContext";
import UserFormStatus from "../../forms/UserFormStatus";

interface EditUserDialogProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    fetchUsers: () => void;
    currentUser: any | null;
}

const EditUserStatusDialog: React.FC<EditUserDialogProps> = ({
    open,
    setOpen,
    fetchUsers,
    currentUser,
}) => {
    const { auth } = useAuth();

    const onSubmit = async (values: any) => {
        const { isActive } = values;
        await axios.put(
            `${baseUrl}/user/${currentUser?._id}`,
            {
                isActive,
            },
            {
                headers: {
                    Authorization: `Bearer ${auth.token}`,
                },
            }
        );
        console.log("hi");
        setOpen(false);
        console.log("2");
        fetchUsers();
    };

    return (
        <Dialog
            open={open}
            onClose={() => setOpen(false)}
            fullWidth={true}
            sx={{ ".MuiPaper-root": { borderRadius: "10px" } }}
        >
            <DialogTitle>Edit User Status</DialogTitle>
            <DialogContent>
                <UserFormStatus
                    onSubmit={onSubmit}
                    mode="edit"
                    currentUser={currentUser}
                />
            </DialogContent>
        </Dialog>
    );
};

export default EditUserStatusDialog;
