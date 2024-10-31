import { Link as RouterLink, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {
    IconMail,
    IconPhone,
    IconCalendar,
    IconGlobe,
    IconHome,
    IconId,
    IconLicense,
    IconTank,
    IconUser,
    IconHeart,
    IconHeartHandshake,
    IconBriefcase,
    IconSchool,
    IconClipboardList,
    IconChessFilled,
} from "@tabler/icons-react";
import {
    Card,
    CardContent,
    Typography,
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
    Box,
    Breadcrumbs,
    Link,
    TextField,
    ListItemIcon,
} from "@mui/material";
import axios from "axios";
import dayjs from "dayjs";
import { baseUrl } from "../../../constant";
import CustomTextField from "../../components/forms/CustomTextField";
import { useAuth } from "../../context/AuthContext";

const Application = () => {
    const { auth } = useAuth();
    console.log(auth);
    const { id } = useParams();
    const [application, setApplication] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const [openDialog, setOpenDialog] = useState(false);
    const [openSecondDialog, setOpenSecondDialog] = useState(false);

    const [selectedDate, setSelectedDate] = useState(dayjs());

    const [formValues, setFormValues] = useState({
        skills: "",
        skillsRemarque: "",
        knowledge: "",
        knowledgeRemarque: "",
        trainingDiplomas: "",
        trainingDiplomasRemarque: "",
        expertise: "",
        expertiseRemarque: "",
        talents: "",
        talentsRemarque: "",
        professionalNetwork: "",
        professionalNetworkRemarque: "",
        experiences: "",
        experiencesRemarque: "",
        projects: "",
        projectsRemarque: "",
        humanQualities: "",
        humanQualitiesRemarque: "",
        salaryPresentation: "",
        salaryPresentationRemarque: "",
        generalPresentation: "",
        generalPresentationRemarque: "",
        capacity: "",
        capacityRemarque: "",
    });

    useEffect(() => {
        fetchApplication();
    }, [id]);

    const handleAccept = async () => {
        try {
            await axios.put(
                `${baseUrl}/reserve-application/${application._id}/accept`
            );
            fetchApplication();
        } catch (error) {
            console.error("Error updating date:", error);
        }
    };

    const fetchApplication = async () => {
        try {
            const response = await axios.get(`${baseUrl}/application/${id}`);
            setApplication(response.data);
            setLoading(false);
        } catch (error) {
            console.error("Error fetching application:", error);
        }
    };

    if (loading) return <CircularProgress />;
    return (
        <Box>
            <Breadcrumbs aria-label="breadcrumb" sx={{ mb: 2 }}>
                <Link color="inherit" component={RouterLink} to="/dashboard">
                    Dashboard
                </Link>
                <Link
                    color="inherit"
                    component={RouterLink}
                    to="/dashboard/reserved-job-offers"
                >
                    Reserved Job Offers Lists
                </Link>
                <Typography color="text.primary">
                    Application Details
                </Typography>
            </Breadcrumbs>

            <Box
                sx={{
                    display: "flex",
                    justifyContent: "flex-end",
                    marginTop: "10px",
                    my: 2,
                }}
            >
                <Button
                    variant="contained"
                    color="secondary"
                    onClick={() => handleAccept()}
                >
                    Hire
                </Button>
            </Box>
            <Card variant="outlined" sx={{ border: "none" }}>
                <CardContent>
                    <Typography variant="h4" gutterBottom>
                        {application.firstName} {application.lastName}
                    </Typography>
                    <Typography variant="h6" color="primary" gutterBottom>
                        Status: {application.status}
                    </Typography>
                    <Divider sx={{ marginY: 2 }} />

                    {/* Basic Information */}
                    <Grid container spacing={3}>
                        <Grid item xs={12}>
                            <Typography variant="h6" gutterBottom>
                                Personal Information
                            </Typography>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <List dense disablePadding>
                                <ListItem>
                                    <ListItemIcon>
                                        <IconMail />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary="Email:"
                                        primaryTypographyProps={{
                                            sx: { fontWeight: "bold" },
                                        }}
                                        secondary={application.email}
                                    />
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon>
                                        <IconPhone />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary="Phone Numbers:"
                                        primaryTypographyProps={{
                                            sx: { fontWeight: "bold" },
                                        }}
                                        secondary={`${application.phoneNumber1}, ${application.phoneNumber2}`}
                                    />
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon>
                                        <IconCalendar />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary="Date of Birth:"
                                        primaryTypographyProps={{
                                            sx: { fontWeight: "bold" },
                                        }}
                                        secondary={dayjs(
                                            application.birthDate
                                        ).format("MM/DD/YYYY")}
                                    />
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon>
                                        <IconGlobe />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary="Nationality:"
                                        primaryTypographyProps={{
                                            sx: { fontWeight: "bold" },
                                        }}
                                        secondary={application.nationality}
                                    />
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon>
                                        <IconHome />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary="Address:"
                                        primaryTypographyProps={{
                                            sx: { fontWeight: "bold" },
                                        }}
                                        secondary={`${application.address}, ${application.zipcode}`}
                                    />
                                </ListItem>
                            </List>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <List dense disablePadding>
                                <ListItem>
                                    <ListItemIcon>
                                        <IconId />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary="CIN:"
                                        primaryTypographyProps={{
                                            sx: { fontWeight: "bold" },
                                        }}
                                        secondary={application.CIN}
                                    />
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon>
                                        <IconCalendar />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary="CIN Date:"
                                        primaryTypographyProps={{
                                            sx: { fontWeight: "bold" },
                                        }}
                                        secondary={dayjs(
                                            application.CINdate
                                        ).format("MM/DD/YYYY")}
                                    />
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon>
                                        <IconHome />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary="CIN Place:"
                                        primaryTypographyProps={{
                                            sx: { fontWeight: "bold" },
                                        }}
                                        secondary={application.CINplace}
                                    />
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon>
                                        <IconLicense />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary="Driving License:"
                                        primaryTypographyProps={{
                                            sx: { fontWeight: "bold" },
                                        }}
                                        secondary={
                                            application.drivingLicenseType
                                        }
                                    />
                                </ListItem>
                                <ListItem>
                                    <ListItemIcon>
                                        <IconTank />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary="Military Status:"
                                        primaryTypographyProps={{
                                            sx: { fontWeight: "bold" },
                                        }}
                                        secondary={
                                            application.militaryStatus
                                                ? "Completed"
                                                : "Pending"
                                        }
                                    />
                                </ListItem>
                            </List>
                        </Grid>
                    </Grid>

                    <Divider sx={{ marginY: 2 }} />

                    <Typography variant="h6" gutterBottom>
                        Family Information
                    </Typography>
                    <List dense disablePadding>
                        <ListItem>
                            <ListItemIcon>
                                <IconUser />
                            </ListItemIcon>
                            <ListItemText
                                primary="Father:"
                                primaryTypographyProps={{
                                    sx: { fontWeight: "bold" },
                                }}
                                secondary={`${application.fatherName}, ${application.fatherJob}`}
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon>
                                <IconUser />
                            </ListItemIcon>
                            <ListItemText
                                primary="Mother:"
                                primaryTypographyProps={{
                                    sx: { fontWeight: "bold" },
                                }}
                                secondary={`${application.motherName}, ${application.motherJob}`}
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon>
                                <IconHeart />
                            </ListItemIcon>
                            <ListItemText
                                primary="Marital Status:"
                                primaryTypographyProps={{
                                    sx: { fontWeight: "bold" },
                                }}
                                secondary={application.situationFamiliale}
                            />
                        </ListItem>
                    </List>
                    <Divider sx={{ marginY: 2 }} />

                    <Typography variant="h6" gutterBottom>
                        Emergency Contact
                    </Typography>
                    <List dense disablePadding>
                        <ListItem>
                            <ListItemIcon>
                                <IconUser />
                            </ListItemIcon>
                            <ListItemText
                                primary="Contact Name:"
                                primaryTypographyProps={{
                                    sx: { fontWeight: "bold" },
                                }}
                                secondary={application.urgencyFullName}
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon>
                                <IconPhone />
                            </ListItemIcon>
                            <ListItemText
                                primary="Phone:"
                                primaryTypographyProps={{
                                    sx: { fontWeight: "bold" },
                                }}
                                secondary={application.urgencyPhoneNumber}
                            />
                        </ListItem>
                        <ListItem>
                            <ListItemIcon>
                                <IconHeartHandshake />
                            </ListItemIcon>
                            <ListItemText
                                primary="Relation:"
                                primaryTypographyProps={{
                                    sx: { fontWeight: "bold" },
                                }}
                                secondary={application.urgencyStatus}
                            />
                        </ListItem>
                    </List>
                    <Divider sx={{ marginY: 2 }} />

                    {/* Job Experiences */}
                    <Typography variant="h6" gutterBottom>
                        Job Experiences
                    </Typography>
                    <List dense>
                        {application.experiences.map((exp: any) => (
                            <ListItem key={exp._id}>
                                <ListItemIcon>
                                    <IconBriefcase />
                                </ListItemIcon>
                                <ListItemText
                                    primary={`${exp.poste} at ${exp.societe}`}
                                    secondary={`Duration: ${exp.duree}, Missions: ${exp.missions}, Contract: ${exp.contractType}, Salary: ${exp.salary}`}
                                />
                            </ListItem>
                        ))}
                    </List>

                    <Divider sx={{ marginY: 2 }} />

                    <Typography variant="h6" gutterBottom>
                        Education
                    </Typography>
                    <List dense>
                        {application.formations.map((edu: any) => (
                            <ListItem key={edu._id}>
                                <ListItemIcon>
                                    <IconSchool />
                                </ListItemIcon>
                                <ListItemText
                                    primary={edu.diploma}
                                    secondary={`${edu.etablissement}, Graduation Year: ${edu.graduationYear}`}
                                />
                            </ListItem>
                        ))}
                    </List>

                    <Divider sx={{ marginY: 2 }} />

                    <Typography variant="h6" gutterBottom>
                        Stages
                    </Typography>
                    <List dense>
                        {application.stages.map((stage: any) => (
                            <ListItem key={stage._id}>
                                <ListItemIcon>
                                    <IconClipboardList />
                                </ListItemIcon>
                                <ListItemText
                                    primary={`${stage.poste} at ${stage.etablissemnt}`}
                                    secondary={`Period: ${stage.periode}`}
                                />
                            </ListItem>
                        ))}
                    </List>

                    <Divider sx={{ marginY: 2 }} />

                    <Typography variant="h6" gutterBottom>
                        Children
                    </Typography>
                    <List dense>
                        {application.children.map((child: any) => (
                            <ListItem key={child._id}>
                                <ListItemIcon>
                                    <IconChessFilled />
                                </ListItemIcon>
                                <ListItemText
                                    primary={`Born on ${child.date} at ${child.place}`}
                                    secondary={`School: ${child.school}`}
                                />
                            </ListItem>
                        ))}
                    </List>
                </CardContent>
            </Card>
        </Box>
    );
};

export default Application;
