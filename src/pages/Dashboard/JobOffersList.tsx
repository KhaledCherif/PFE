import { useState, useEffect } from "react";
import axios from "axios";
import {
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Button,
    CircularProgress,
    Box,
    Typography,
    Stack,
    Breadcrumbs,
    Link,
} from "@mui/material";
import { IconEye, IconPencil } from "@tabler/icons-react";
import { baseUrl } from "../../../constant";
import { Link as RouterLink } from "react-router-dom";
import EditJobOfferDialog from "../../components/dashboard/job-offers/Edit";
import CreateJobOfferDialog from "../../components/dashboard/job-offers/Create";

interface JobOffer {
    _id: string;
    title: string;
    description: string;
    numberOfPeopleWanted: number;
    tag: string;
}

const JobOffersList = () => {
    const [jobOffers, setJobOffers] = useState([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [editDialogOpen, setEditDialogOpen] = useState<boolean>(false);
    const [createDialogOpen, setCreateDialogOpen] = useState<boolean>(false);

    const [currentOffer, setCurrentOffer] = useState<JobOffer>({
        _id: "",
        title: "",
        description: "",
        numberOfPeopleWanted: 0,
        tag: "",
    });

    const fetchJobOffers = async () => {
        setLoading(true);
        try {
            const response = await axios.get(`${baseUrl}/jobOffer`);
            setJobOffers(response.data);
        } catch (error) {
            console.error("Error fetching job offers:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobOffers();
    }, []);

    const handleEdit = (offer: any) => {
        setCurrentOffer(offer);
        setEditDialogOpen(true);
    };

    const handleEndOffer = async (id: any) => {
        try {
            await axios.delete(`${baseUrl}/jobOffer/${id}`);
            fetchJobOffers();
        } catch (error) {
            console.error("Error updating date:", error);
        }
    };

    return (
        <Box>
            <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 2 }}>
                <Link color="inherit" component={RouterLink} to="/dashboard">
                    Dashboard
                </Link>
                <Typography color="text.primary">Job Offers Lists</Typography>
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
                        borderBottom: "none",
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
                                    Title
                                </TableCell>
                                <TableCell
                                    sx={{
                                        fontWeight: "Bold",
                                        borderBottom: "1px solid #ddd",
                                    }}
                                >
                                    Description
                                </TableCell>
                                <TableCell
                                    sx={{
                                        fontWeight: "Bold",
                                        borderBottom: "1px solid #ddd",
                                    }}
                                >
                                    People Wanted
                                </TableCell>
                                <TableCell
                                    sx={{
                                        fontWeight: "Bold",
                                        borderBottom: "1px solid #ddd",
                                    }}
                                >
                                    tag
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
                            {jobOffers.map((offer: any) => (
                                <TableRow key={offer._id}>
                                    <TableCell
                                        sx={{ borderBottom: "1px solid #ddd" }}
                                    >
                                        {offer.title}
                                    </TableCell>
                                    <TableCell
                                        sx={{ borderBottom: "1px solid #ddd" }}
                                    >
                                        {offer.description}
                                    </TableCell>
                                    <TableCell
                                        sx={{ borderBottom: "1px solid #ddd" }}
                                    >
                                        {offer.numberOfPeopleWanted}
                                    </TableCell>
                                    <TableCell
                                        sx={{ borderBottom: "1px solid #ddd" }}
                                    >
                                        {offer.tag}
                                    </TableCell>
                                    <TableCell
                                        sx={{ borderBottom: "1px solid #ddd" }}
                                    >
                                        <Stack direction="row" spacing={1}>
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                color="primary"
                                                sx={{ borderRadius: "10px" }}
                                                onClick={() =>
                                                    handleEdit(offer)
                                                }
                                            >
                                                <IconPencil />
                                                Edit
                                            </Button>
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                color="info"
                                                sx={{ borderRadius: "10px" }}
                                                component={RouterLink}
                                                to={`/dashboard/job-offer/${offer._id}`}
                                            >
                                                <IconEye />
                                                View
                                            </Button>
                                            <Button
                                                size="small"
                                                variant="outlined"
                                                color="error"
                                                sx={{ borderRadius: "10px" }}
                                                onClick={() =>
                                                    handleEndOffer(offer._id)
                                                }
                                            >
                                                End
                                            </Button>
                                        </Stack>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
            <EditJobOfferDialog
                currentOffer={currentOffer}
                open={editDialogOpen}
                setOpen={setEditDialogOpen}
                fetchJobOffers={fetchJobOffers}
            />
            <CreateJobOfferDialog
                open={createDialogOpen}
                setOpen={setCreateDialogOpen}
                fetchJobOffers={fetchJobOffers}
            />
        </Box>
    );
};

export default JobOffersList;
