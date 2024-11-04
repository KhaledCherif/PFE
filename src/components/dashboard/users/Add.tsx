import { Dialog, DialogTitle, DialogContent } from "@mui/material";
import { baseUrl } from "../../../../constant";
import axios from "axios";
import { useAuth } from "../../../context/AuthContext";
import UserForm from "../../forms/UserForm";

interface CreateUserDialogProps {
    open: boolean;
    setOpen: (open: boolean) => void;
    fetchUsers: () => void;
}

const CreateUserDialog: React.FC<CreateUserDialogProps> = ({
    open,
    setOpen,
    fetchUsers,
}) => {
    const { auth } = useAuth();

    const onSubmit = async (values: any) => {
        const { name, prename, email, password, isActive } = values;
        await axios.post(
            `${baseUrl}/user/`,
            {
                name,
                prename,
                email,
                password,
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
            <DialogTitle>Create User</DialogTitle>
            <DialogContent>
                <UserForm onSubmit={onSubmit} mode="create" />
            </DialogContent>
        </Dialog>
    );
};

export default CreateUserDialog;
