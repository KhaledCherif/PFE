import axios from "axios";
import { useState, useEffect } from "react";
import { useAuth } from "../../context/AuthContext";
import { Link as RouterLink } from "react-router-dom";
import {
    Box,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Button,
    CircularProgress,
    Breadcrumbs,
    Link,
} from "@mui/material";
import { IconEye } from "@tabler/icons-react";

const AcceptedJobOffers = () => {
    const [jobOffers, setJobOffers] = useState([]);
    const [loading, setLoading] = useState<boolean>(true);
    const { auth } = useAuth();

    const fetchJobOffers = async () => {
        setLoading(true);
        try {
            const response = await axios.get(
                "http://localhost:3000/api/accepted-application/",
                {
                    headers: {
                        Authorization: `Bearer ${auth.token}`,
                    },
                }
            );
            setJobOffers(response.data.AcceptedApplications);
        } catch (error) {
            console.error("Error fetching job offers:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchJobOffers();
    }, []);

    return (
        <Box sx={{ padding: 2 }}>
            <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 2 }}>
                <Link color="inherit" component={RouterLink} to="/dashboard">
                    Dashboard
                </Link>
                <Typography color="text.primary">
                    Accepted Job Offers List
                </Typography>
            </Breadcrumbs>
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
                    sx={{ border: "1px solid #ddd", borderRadius: "10px" }}
                >
                    <Table sx={{ minWidth: 650 }}>
                        <TableHead>
                            <TableRow>
                                <TableCell
                                    sx={{
                                        fontWeight: "bold",
                                        borderBottom: "1px solid #ddd",
                                    }}
                                >
                                    Job Title
                                </TableCell>
                                <TableCell
                                    sx={{
                                        fontWeight: "bold",
                                        borderBottom: "1px solid #ddd",
                                    }}
                                >
                                    Tag
                                </TableCell>
                                <TableCell
                                    sx={{
                                        fontWeight: "bold",
                                        borderBottom: "1px solid #ddd",
                                    }}
                                >
                                    Created At
                                </TableCell>
                                <TableCell
                                    sx={{
                                        fontWeight: "bold",
                                        borderBottom: "1px solid #ddd",
                                    }}
                                >
                                    Applications
                                </TableCell>
                                <TableCell
                                    sx={{
                                        fontWeight: "bold",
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
                                    <TableCell>{offer.title}</TableCell>
                                    <TableCell>{offer.tag}</TableCell>
                                    <TableCell>
                                        {new Date(
                                            offer.createdAt
                                        ).toLocaleDateString()}
                                    </TableCell>
                                    <TableCell>
                                        {offer.applications.length}{" "}
                                        Application(s)
                                    </TableCell>
                                    <TableCell>
                                        <Button
                                            size="small"
                                            variant="outlined"
                                            color="info"
                                            sx={{ borderRadius: "10px" }}
                                            component={RouterLink}
                                            to={`/dashboard/accepted-job-offer/title/${offer.title}?tag=${offer.tag}`}
                                        >
                                            <IconEye />
                                            View
                                        </Button>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </Box>
    );
};

export default AcceptedJobOffers;
