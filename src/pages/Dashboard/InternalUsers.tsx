import { useState, useEffect } from "react";
import axios from "axios";
import {
    Box,
    Breadcrumbs,
    Link,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    CircularProgress,
    Stack,
    Button,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { baseUrl } from "../../../constant";
import { IconPencil, IconTrash } from "@tabler/icons-react";
import CreateUserDialog from "../../components/dashboard/users/Add";
import EditUserDialog from "../../components/dashboard/users/Edit";
import EditUserStatusDialog from "../../components/dashboard/users/EditStatus";
import DeleteUserDialog from "../../components/dashboard/users/Delete";
import { useAuth } from "../../context/AuthContext";

interface User {
    _id: string;
    name: string;
    prename: string;
    email: string;
    role: string;
    isActive: boolean;
}

const InternalUsers = () => {
    const { auth } = useAuth();
    const [users, setUsers] = useState<User[]>([
        {
            _id: "",
            name: "",
            prename: "",
            email: "",
            role: "",
            isActive: true,
        },
    ]);
    const [loading, setLoading] = useState<boolean>(true);
    const [createDialogOpen, setCreateDialogOpen] = useState<boolean>(false);
    const [editDialogOpen, setEditDialogOpen] = useState<boolean>(false);
    const [editStatusDialogOpen, setEditStatusDialogOpen] =
        useState<boolean>(false);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState<boolean>(false);

    const [currentUser, setCurrentUser] = useState<User>({
        _id: "",
        name: "",
        prename: "",
        email: "",
        role: "",
        isActive: true,
    });

    // Function to open the delete dialog
    const handleDelete = (user: any) => {
        setCurrentUser(user);
        setDeleteDialogOpen(true);
    };

    const handleEdit = (offer: any) => {
        console.log(offer.isChanged);
        setCurrentUser(offer);
        if (offer.isChanged) setEditStatusDialogOpen(true);
        else setEditDialogOpen(true);
    };
    const fetchUsers = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`${baseUrl}/user`);
            setUsers(response.data);
        } catch (error) {
            console.error("Error fetching users:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchUsers();
        setCurrentUser(auth?.user);
        console.log(users);
    }, []);

    return (
        <Box>
            <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 2 }}>
                <Link color="inherit" component={RouterLink} to="/dashboard">
                    Dashboard
                </Link>
                <Typography color="text.primary">Internal Users</Typography>
            </Breadcrumbs>
            <Box sx={{ display: "flex", justifyContent: "flex-end", my: 2 }}>
                <Button
                    variant="contained"
                    color="secondary"
                    sx={{ borderRadius: "10px", color: "white" }}
                    onClick={() => setCreateDialogOpen(true)}
                >
                    Create
                </Button>
            </Box>
            {loading ? (
                <Box
                    sx={{
                        display: "flex",
                        justifyContent: "center",
                        marginTop: "20px",
                    }}
                >
                    <CircularProgress />
                </Box>
            ) : (
                <TableContainer
                    sx={{
                        border: "1px solid #ddd",
                        borderRadius: "10px",
                    }}
                >
                    <Table sx={{ minWidth: 650 }}>
                        <TableHead>
                            <TableRow>
                                <TableCell
                                    sx={{
                                        fontWeight: "Bold",
                                        borderBottom: "1px solid #ddd",
                                    }}
                                >
                                    Name
                                </TableCell>
                                <TableCell
                                    sx={{
                                        fontWeight: "Bold",
                                        borderBottom: "1px solid #ddd",
                                    }}
                                >
                                    Prename
                                </TableCell>
                                <TableCell
                                    sx={{
                                        fontWeight: "Bold",
                                        borderBottom: "1px solid #ddd",
                                    }}
                                >
                                    Email
                                </TableCell>

                                <TableCell
                                    sx={{
                                        fontWeight: "Bold",
                                        borderBottom: "1px solid #ddd",
                                    }}
                                >
                                    Active
                                </TableCell>
                                <TableCell
                                    sx={{
                                        fontWeight: "Bold",
                                        borderBottom: "1px solid #ddd",
                                    }}
                                >
                                    Actions
                                </TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {users?.map(
                                (user) =>
                                    user && ( // Add this check to skip null values
                                        <TableRow key={user._id}>
                                            <TableCell
                                                sx={{
                                                    borderBottom:
                                                        "1px solid #ddd",
                                                }}
                                            >
                                                {user.name}
                                            </TableCell>
                                            <TableCell
                                                sx={{
                                                    borderBottom:
                                                        "1px solid #ddd",
                                                }}
                                            >
                                                {user.prename}
                                            </TableCell>
                                            <TableCell
                                                sx={{
                                                    borderBottom:
                                                        "1px solid #ddd",
                                                }}
                                            >
                                                {user.email}
                                            </TableCell>
                                            <TableCell
                                                sx={{
                                                    borderBottom:
                                                        "1px solid #ddd",
                                                }}
                                            >
                                                {user.isActive ? "Yes" : "No"}
                                            </TableCell>
                                            <TableCell
                                                sx={{
                                                    borderBottom:
                                                        "1px solid #ddd",
                                                }}
                                            >
                                                <Stack
                                                    direction="row"
                                                    spacing={1}
                                                >
                                                    <Button
                                                        size="small"
                                                        variant="outlined"
                                                        color="primary"
                                                        sx={{
                                                            borderRadius:
                                                                "10px",
                                                        }}
                                                        onClick={() =>
                                                            handleEdit(user)
                                                        }
                                                    >
                                                        <IconPencil />
                                                        Edit
                                                    </Button>
                                                    <Button
                                                        size="small"
                                                        variant="outlined"
                                                        color="error"
                                                        sx={{
                                                            borderRadius:
                                                                "10px",
                                                        }}
                                                        onClick={() =>
                                                            handleDelete(user)
                                                        }
                                                    >
                                                        <IconTrash />
                                                        Delete
                                                    </Button>
                                                </Stack>
                                            </TableCell>
                                        </TableRow>
                                    )
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
            <CreateUserDialog
                open={createDialogOpen}
                setOpen={setCreateDialogOpen}
                fetchUsers={fetchUsers}
            />
            <EditUserDialog
                open={editDialogOpen}
                setOpen={setEditDialogOpen}
                currentUser={currentUser}
                fetchUsers={fetchUsers}
            />
            <EditUserStatusDialog
                open={editStatusDialogOpen}
                setOpen={setEditStatusDialogOpen}
                currentUser={currentUser}
                fetchUsers={fetchUsers}
            />
            <DeleteUserDialog
                open={deleteDialogOpen}
                setOpen={setDeleteDialogOpen}
                fetchUsers={fetchUsers}
                currentUser={currentUser}
            />
        </Box>
    );
};

export default InternalUsers;
