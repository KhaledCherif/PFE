import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
    Card,
    CardContent,
    Typography,
    Container,
    CircularProgress,
    Divider,
    Grid,
    List,
    ListItem,
    ListItemText,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
} from "@mui/material";
import axios from "axios";
import dayjs from "dayjs";

const Application = () => {
    const { id } = useParams();
    const [application, setApplication] = useState(null);
    const [loading, setLoading] = useState(true);

    const [openDialog, setOpenDialog] = useState(false);
    const [selectedDate, setSelectedDate] = useState(dayjs());

    useEffect(() => {
        fetchApplication();
    }, [id]);

    const handleDateChange = (event) => {
        setSelectedDate(dayjs(event.target.value));
    };

    const handleConfirmDate = async () => {
        try {
            await axios.put(
                `http://localhost:3000/api/application/${application._id}/point`,
                { date: selectedDate.toISOString() }
            );
            setOpenDialog(false);
            fetchApplication(); // Refetch data after updating
        } catch (error) {
            console.error("Error updating date:", error);
        }
    };

    const fetchApplication = async () => {
        try {
            const response = await axios.get(
                `http://localhost:3000/api/application/${id}`
            );
            setApplication(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching application:", error);
        }
    };

    if (loading) return <CircularProgress />;

    return (
        <Container>
            <Card>
                <CardContent>
                    <Typography variant="h4" gutterBottom>
                        {application.firstName} {application.lastName}
                    </Typography>
                    <Typography variant="h6" color="primary">
                        Status: {application.status}
                    </Typography>
                    <Divider sx={{ marginY: 2 }} />

                    {/* Basic Information */}
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={6}>
                            <Typography variant="body1">
                                Email: {application.email}
                            </Typography>
                            <Typography variant="body1">
                                Phone Numbers: {application.phoneNumber1},{" "}
                                {application.phoneNumber2}
                            </Typography>
                            <Typography variant="body1">
                                Date of Birth: {application.birthDate}
                            </Typography>
                            <Typography variant="body1">
                                Nationality: {application.nationality}
                            </Typography>
                            <Typography variant="body1">
                                Address: {application.address},{" "}
                                {application.zipcode}
                            </Typography>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <Typography variant="body1">
                                CIN: {application.CIN}
                            </Typography>
                            <Typography variant="body1">
                                CIN Date: {application.CINdate}
                            </Typography>
                            <Typography variant="body1">
                                CIN Place: {application.CINplace}
                            </Typography>
                            <Typography variant="body1">
                                Driving License:{" "}
                                {application.drivingLicenseType}
                            </Typography>
                            <Typography variant="body1">
                                Military Status:{" "}
                                {application.militaryStatus
                                    ? "Completed"
                                    : "Pending"}
                            </Typography>
                        </Grid>
                    </Grid>

                    <Divider sx={{ marginY: 2 }} />

                    {/* Family Information */}
                    <Typography variant="h6" gutterBottom>
                        Family Information
                    </Typography>
                    <Typography variant="body1">
                        Father: {application.fatherName},{" "}
                        {application.fatherJob}
                    </Typography>
                    <Typography variant="body1">
                        Mother: {application.motherName},{" "}
                        {application.motherJob}
                    </Typography>
                    <Typography variant="body1">
                        Marital Status: {application.situationFamiliale}
                    </Typography>

                    <Divider sx={{ marginY: 2 }} />

                    {/* Emergency Contact */}
                    <Typography variant="h6" gutterBottom>
                        Emergency Contact
                    </Typography>
                    <Typography variant="body1">
                        Contact Name: {application.urgencyFullName}
                    </Typography>
                    <Typography variant="body1">
                        Phone: {application.urgencyPhoneNumber}
                    </Typography>
                    <Typography variant="body1">
                        Relation: {application.urgencyStatus}
                    </Typography>

                    <Divider sx={{ marginY: 2 }} />

                    {/* Job Experiences */}
                    <Typography variant="h6" gutterBottom>
                        Job Experiences
                    </Typography>
                    <List>
                        {application.experiences.map((exp) => (
                            <ListItem key={exp._id}>
                                <ListItemText
                                    primary={`${exp.poste} at ${exp.societe}`}
                                    secondary={`Duration: ${exp.duree}, Missions: ${exp.missions}, Contract: ${exp.contractType}, Salary: $${exp.salary}`}
                                />
                            </ListItem>
                        ))}
                    </List>

                    <Divider sx={{ marginY: 2 }} />

                    {/* Education */}
                    <Typography variant="h6" gutterBottom>
                        Education
                    </Typography>
                    <List>
                        {application.formations.map((edu) => (
                            <ListItem key={edu._id}>
                                <ListItemText
                                    primary={edu.diploma}
                                    secondary={`${edu.etablissement}, Graduation Year: ${edu.graduationYear}`}
                                />
                            </ListItem>
                        ))}
                    </List>

                    <Divider sx={{ marginY: 2 }} />

                    {/* Stages */}
                    <Typography variant="h6" gutterBottom>
                        Stages
                    </Typography>
                    <List>
                        {application.stages.map((stage) => (
                            <ListItem key={stage._id}>
                                <ListItemText
                                    primary={`${stage.poste} at ${stage.etablissemnt}`}
                                    secondary={`Period: ${stage.periode}`}
                                />
                            </ListItem>
                        ))}
                    </List>

                    <Divider sx={{ marginY: 2 }} />

                    {/* Children */}
                    <Typography variant="h6" gutterBottom>
                        Children
                    </Typography>
                    <List>
                        {application.children.map((child) => (
                            <ListItem key={child._id}>
                                <ListItemText
                                    primary={`Born on ${child.date} at ${child.place}`}
                                    secondary={`School: ${child.school}`}
                                />
                            </ListItem>
                        ))}
                    </List>
                    <div
                        style={{
                            display: "flex",
                            justifyContent: "flex-end",
                            marginTop: "10px",
                        }}
                    >
                        {application?.dateInterview ? (
                            <Button
                                variant="contained"
                                color="secondary"
                                onClick={() => setOpenDialog(true)}
                            >
                                Edit Date of Interview
                            </Button>
                        ) : (
                            <Button
                                variant="contained"
                                color="secondary"
                                onClick={() => setOpenDialog(true)}
                            >
                                Fix Interview Date
                            </Button>
                        )}
                    </div>
                </CardContent>
            </Card>
            {/* Date Picker Dialog */}
            <Dialog open={openDialog} onClose={() => setOpenDialog(false)}>
                <DialogTitle>Set Interview Date and Time</DialogTitle>
                <DialogContent>
                    <TextField
                        label="Date and Time"
                        type="datetime-local"
                        fullWidth
                        value={selectedDate.format("YYYY-MM-DDTHH:mm")}
                        onChange={handleDateChange}
                        InputLabelProps={{
                            shrink: true,
                        }}
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
                    <Button
                        onClick={handleConfirmDate}
                        color="primary"
                        variant="contained"
                    >
                        Confirm
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default Application;
