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

const Schedule = () => {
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
            const response = await axios.get(`${baseUrl}/application/schedule`);
            setApplications(response.data);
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

    function formatDateTime(dateTimeString) {
        const date = new Date(dateTimeString);

        // Format the date part
        const formattedDate = date.toLocaleDateString();

        // Format the time part (hours and minutes only)
        const formattedTime = date.toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
        });

        // Combine the date and time parts
        return `${formattedDate} ${formattedTime}`;
    }

    return (
        <Box>
            <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 2 }}>
                <Link color="inherit" to="/dashboard">
                    Dashboard
                </Link>
            </Breadcrumbs>
            <Typography variant="h4" sx={{ marginBottom: "10px" }}>
                Schedule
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
                                job Offer title
                            </TableCell>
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
                            {/* <TableCell
                                sx={{
                                    fontWeight: "Bold",
                                    borderBottom: "1px solid #ddd",
                                }}
                            >
                                Actions
                            </TableCell> */}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {applications.length > 0 ? (
                            applications.map((application) => (
                                <TableRow key={application._id}>
                                    <TableCell
                                        sx={{ borderBottom: "1px solid #ddd" }}
                                    >
                                        {application.jobOffer.title}
                                    </TableCell>
                                    <TableCell
                                        sx={{ borderBottom: "1px solid #ddd" }}
                                    >
                                        {application.firstName}{" "}
                                        {application.lastName}
                                    </TableCell>
                                    <TableCell
                                        sx={{ borderBottom: "1px solid #ddd" }}
                                    >
                                        <Chip
                                            label="Pending"
                                            size="small"
                                            color="error"
                                            variant="outlined"
                                        />
                                    </TableCell>
                                    <TableCell
                                        sx={{ borderBottom: "1px solid #ddd" }}
                                    >
                                        {formatDateTime(
                                            application.dateInterview
                                        )}
                                    </TableCell>
                                    <TableCell
                                        sx={{ borderBottom: "1px solid #ddd" }}
                                    >
                                        Email: {application.email} | Phone:{" "}
                                        {application.phoneNumber1} |{" "}
                                        {application.phoneNumber2}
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

export default Schedule;
