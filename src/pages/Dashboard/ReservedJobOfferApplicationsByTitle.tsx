import { Link, useParams, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import {
    Typography,
    CircularProgress,
    Button,
    Box,
    Table,
    TableContainer,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    Stack,
    Breadcrumbs,
    Chip,
} from "@mui/material";
import axios from "axios";
import { baseUrl } from "../../../constant";
import { IconEye, IconInfoCircle } from "@tabler/icons-react";

const ReservedJobOfferApplicationsByTitle = () => {
    const { title } = useParams();
    const location = useLocation();
    const queryParams = new URLSearchParams(location.search);
    const tag = queryParams.get("tag");
    const [applications, setApplications] = useState([
        {
            _id: 0,
            firstName: "",
            lastName: "",
            email: "",
            birthDate: "",
            nationality: "",
            phoneNumber1: "",
            phoneNumber2: "",
            status: "",
            dateInterview: "",
            CIN: "",
            address: "",
            zipcode: "",
        },
    ]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchApplicationsByJobOffer();
    }, [title]);

    const fetchApplicationsByJobOffer = async () => {
        try {
            const response = await axios.get(
                `${baseUrl}/reserve-application/${title}?tag=${tag}`
            );
            setApplications(response.data.reserveApplication.applications);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching job offer:", error);
        }
    };

    if (loading)
        return (
            <Box
                sx={{
                    display: "flex",
                    justifyContent: "center",
                    marginTop: "20px",
                }}
            >
                <CircularProgress />
            </Box>
        );

    const handleAccept = async (id: any) => {
        try {
            await axios.put(`${baseUrl}/application/${id}/accept`);
            fetchApplicationsByJobOffer();
        } catch (error) {
            console.error("Error updating date:", error);
        }
    };

    return (
        <Box>
            <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 2 }}>
                <Link color="inherit" to="/dashboard">
                    Dashboard
                </Link>
                <Link color="inherit" to="/dashboard/reserved-job-offers">
                    Reserved Job Offers List
                </Link>
                <Typography color="text.primary">
                    Reserved Job Offer Applications
                </Typography>
            </Breadcrumbs>
            <Typography variant="h4" sx={{ marginBottom: "10px" }}>
                Applications
            </Typography>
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
                                Name
                            </TableCell>
                            <TableCell
                                sx={{
                                    fontWeight: "Bold",
                                    borderBottom: "1px solid #ddd",
                                }}
                            >
                                CIN
                            </TableCell>
                            <TableCell
                                sx={{
                                    fontWeight: "Bold",
                                    borderBottom: "1px solid #ddd",
                                }}
                            >
                                Status
                            </TableCell>
                            <TableCell
                                sx={{
                                    fontWeight: "Bold",
                                    borderBottom: "1px solid #ddd",
                                }}
                            >
                                Date of Interview
                            </TableCell>
                            <TableCell
                                sx={{
                                    fontWeight: "Bold",
                                    borderBottom: "1px solid #ddd",
                                }}
                            >
                                Contact Information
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
                        {applications.length > 0 ? (
                            applications.map((application) => (
                                <TableRow key={application._id}>
                                    <TableCell
                                        sx={{ borderBottom: "1px solid #ddd" }}
                                    >
                                        {application.firstName}{" "}
                                        {application.lastName}
                                    </TableCell>
                                    <TableCell
                                        sx={{ borderBottom: "1px solid #ddd" }}
                                    >
                                        {application.CIN}
                                    </TableCell>
                                    <TableCell
                                        sx={{ borderBottom: "1px solid #ddd" }}
                                    >
                                        {application.status === "Pending" && (
                                            <Chip
                                                label="Pending"
                                                size="small"
                                                color="warning"
                                                variant="outlined"
                                            />
                                        )}
                                        {application.status === "Active" && (
                                            <Chip
                                                label="Active"
                                                size="small"
                                                color="success"
                                                variant="outlined"
                                            />
                                        )}
                                        {application.status === "Decline" && (
                                            <Chip
                                                label="Decline"
                                                size="small"
                                                color="error"
                                                variant="outlined"
                                            />
                                        )}
                                    </TableCell>
                                    <TableCell
                                        sx={{ borderBottom: "1px solid #ddd" }}
                                    >
                                        {new Date(
                                            application.dateInterview
                                        ).toLocaleDateString()}
                                    </TableCell>
                                    <TableCell
                                        sx={{ borderBottom: "1px solid #ddd" }}
                                    >
                                        Email: {application.email} | Phone:{" "}
                                        {application.phoneNumber1} |{" "}
                                        {application.phoneNumber2}
                                    </TableCell>
                                    <TableCell
                                        sx={{ borderBottom: "1px solid #ddd" }}
                                    >
                                        <Button
                                            size="small"
                                            variant="outlined"
                                            color="info"
                                            sx={{
                                                borderRadius: "10px",
                                                marginRight: "10px",
                                            }}
                                            component={Link}
                                            to={`/dashboard/reserved-application/${application._id}`}
                                        >
                                            <IconEye />
                                            View
                                        </Button>
                                        <Button
                                            size="small"
                                            variant="outlined"
                                            color="success"
                                            sx={{ borderRadius: "10px" }}
                                            onClick={() =>
                                                handleAccept(application._id)
                                            }
                                        >
                                            Hire
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell
                                    colSpan={6}
                                    sx={{
                                        borderBottom: "1px solid #ddd",
                                        textAlign: "center",
                                    }}
                                >
                                    <Stack
                                        direction="row"
                                        spacing={1}
                                        justifyContent="center"
                                    >
                                        <IconInfoCircle />
                                        <Typography variant="body1">
                                            No Applicants for now
                                        </Typography>
                                    </Stack>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export default ReservedJobOfferApplicationsByTitle;
