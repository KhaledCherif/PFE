import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
    Card,
    CardContent,
    Typography,
    Container,
    CircularProgress,
    Button,
    Grid,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const JobOffer = () => {
    const { id } = useParams();
    const [jobOffer, setJobOffer] = useState({
        _id: 0,
        description: "",
        title: "",
        numberOfPeopleWanted: 0,
        tags: [],
    });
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
    const navigate = useNavigate();

    useEffect(() => {
        fetchJobOffer();
        fetchApplicationsByJobOffer();
    }, [id]);

    const fetchApplicationsByJobOffer = async () => {
        try {
            const response = await axios.get(
                `http://localhost:3000/api/application/${id}/applications`
            );
            setApplications(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching job offer:", error);
        }
    };
    const fetchJobOffer = async () => {
        try {
            const response = await axios.get(
                `http://localhost:3000/api/jobOffer/${id}`
            );
            setJobOffer(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching job offer:", error);
        }
    };

    const handleView = (id: number) => {
        navigate(`/application/${id}`);
    };

    if (loading) return <CircularProgress />;

    return (
        <Container>
            <Card sx={{ marginBottom: "20px" }}>
                <CardContent>
                    <Typography variant="h4">{jobOffer.title}</Typography>
                    <Typography variant="body2">
                        {jobOffer.description || "No description available"}
                    </Typography>
                    <Typography variant="caption" display="block" gutterBottom>
                        People wanted: {jobOffer.numberOfPeopleWanted}
                    </Typography>
                    <Typography variant="caption" display="block" gutterBottom>
                        Tags: {jobOffer.tags.join(", ") || "No tags"}
                    </Typography>
                </CardContent>
            </Card>
            <Typography variant="h4">Application</Typography>
            {applications.map((application) => (
                <Grid
                    item
                    sx={{ marginTop: "30px" }}
                    xs={12}
                    sm={6}
                    md={4}
                    key={application._id}
                >
                    <Card>
                        <CardContent>
                            <Typography variant="h6">
                                {application.firstName}
                                {application.lastName} | {application.CIN}
                            </Typography>
                            <Typography variant="body2" color="primary">
                                {application.status}
                            </Typography>
                            {application.dateInterview && (
                                <Typography variant="body2" color="primary">
                                    Date of interview:{" "}
                                    {application.dateInterview}
                                </Typography>
                            )}
                            <Typography>{application.CIN}</Typography>
                            <Typography>{application.email}</Typography>
                            <Typography variant="caption">
                                Born in: {application.birthDate} /{"   "}
                                {application.nationality}
                            </Typography>
                            <Typography
                                variant="caption"
                                display="block"
                                gutterBottom
                            >
                                Phone numbers: {application.phoneNumber1} |{" "}
                                {application.phoneNumber2}
                            </Typography>
                            <Typography
                                variant="caption"
                                display="block"
                                gutterBottom
                            >
                                Adress: {application.address} |{" "}
                                {application.zipcode}
                            </Typography>

                            <div
                                style={{
                                    display: "flex",
                                    justifyContent: "flex-end",
                                    marginTop: "10px",
                                }}
                            >
                                <Button
                                    size="small"
                                    color="primary"
                                    variant="contained"
                                    onClick={() => handleView(application._id)}
                                >
                                    View
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </Grid>
            ))}
        </Container>
    );
};

export default JobOffer;
