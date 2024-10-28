import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import {
    Card,
    CardContent,
    Typography,
    Divider,
    Grid,
    List,
    ListItem,
    ListItemText,
    Button,
    TextField,
    FormControlLabel,
    Checkbox,
    MenuItem,
    Select,
    Container,
    Box,
    ListItemIcon,
    Grid2,
    Link,
} from "@mui/material";
import axios from "axios";
import { baseUrl } from "../../../constant";
import PageContainer from "../../components/layout/Container";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";
import CustomTextField from "../../components/forms/CustomTextField";
import {
    IconCalendar,
    IconGlobe,
    IconHome,
    IconMail,
    IconPhone,
} from "@tabler/icons-react";
import dayjs from "dayjs";

const CompleteApplication = () => {
    const { id } = useParams();
    const [application, setApplication] = useState({
        nationality: "",
        birthDate: "",
        birthPlace: "",
        stages: [],
        formations: [],
        children: [],
        experiences: [],
    });
    const [open, setOpen] = useState(false);

    const [formData, setFormData] = useState({
        nationality: "",
        birthDate: "",
        birthPlace: "",
        CIN: "",
        CINplace: "",
        CINdate: "",
        address: "",
        zipcode: "",
        phoneNumber2: "",
        militaryStatus: false,
        militaryDate: "",
        drivingLicenseType: "",
        situationFamiliale: "",
        fatherName: "",
        fatherJob: "",
        motherName: "",
        motherJob: "",
        partnersJob: "",
        partnersEmployee: "",
        urgencyFullName: "",
        urgencyStatus: "",
        urgencyPhoneNumber: "",
        enseignement: false,
        enseignementLequel: "",
        Q1: "",
        Q2: "",
        Q3: "",
        Q4: "",
        Q5: "",
        Q6: "",
        Q7: "",
        Q8: "",
        smoking: "",
        word: "",
        excel: "",
        powerPoint: "",
        arabe: "",
        francais: "",
        anglais: "",
        stages: [],
        formations: [],
        children: [],
        experiences: [],
    });

    useEffect(() => {
        fetchApplication();
    }, [id]);

    const fetchApplication = async () => {
        try {
            const response = await axios.get(`${baseUrl}/application/${id}`);
            setApplication(response.data);
        } catch (error) {
            console.error("Error fetching application:", error);
        }
    };

    const handleSubmit = async () => {
        try {
            await axios.put(`${baseUrl}/application/${id}`, formData);
            setOpen(false);
            setApplication((prev) => ({ ...prev, ...formData }));
        } catch (error) {
            console.error("Failed to submit application", error);
        }
    };

    const addNestedItem = (field) => {
        setFormData((prev) => ({
            ...prev,
            [field]: [...prev[field], {}],
        }));
    };

    const updateNestedItem = (field, index, key, value) => {
        setFormData((prev) => {
            const updatedField = [...prev[field]];
            updatedField[index][key] = value;
            return { ...prev, [field]: updatedField };
        });
    };

    const removeNestedItem = (field, index) => {
        setFormData((prev) => {
            const updatedField = [...prev[field]];
            updatedField.splice(index, 1);
            return { ...prev, [field]: updatedField };
        });
    };

    const handleAddItem = (field) => {
        setFormData((prev) => ({
            ...prev,
            [field]: [...prev[field], {}],
        }));
    };

    return (
        <PageContainer title="Finish Your Application">
            <Navbar />
            <Container sx={{ my: 2, mb: 4 }}>
                <h2>Finish your Application</h2>
                <Card>
                    <CardContent>
                        <Typography variant="h4" gutterBottom>
                            {application.firstName} {application.lastName}
                        </Typography>
                        <Typography variant="h6" color="primary">
                            Status: {application.status}
                        </Typography>
                        <Divider sx={{ marginY: 2 }} />

                        <Grid2 container spacing={3}>
                            <Grid2 size={{ xs: 12 }}>
                                <Typography variant="h6" gutterBottom>
                                    Personal Information
                                </Typography>
                            </Grid2>
                            <Grid2 size={{ xs: 12, sm: 6 }}>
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
                            </Grid2>

                            <Grid item xs={12} sm={6}>
                                {application.CIN && (
                                    <>
                                        <Typography variant="body1">
                                            CIN: {application.CIN}
                                        </Typography>
                                        <Typography variant="body1">
                                            CIN Date: {application.CINdate}
                                        </Typography>
                                        <Typography variant="body1">
                                            CIN Place: {application.CINplace}
                                        </Typography>
                                    </>
                                )}
                                {application.drivingLicenseType && (
                                    <Typography variant="body1">
                                        Driving License:{" "}
                                        {application.drivingLicenseType}
                                    </Typography>
                                )}
                                {application.militaryStatus && (
                                    <Typography variant="body1">
                                        Military Status:{" "}
                                        {application.militaryStatus
                                            ? "Completed"
                                            : "Pending"}
                                    </Typography>
                                )}
                            </Grid>
                        </Grid2>

                        {application.situationFamiliale && (
                            <>
                                <Divider sx={{ marginY: 2 }} />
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
                                    Marital Status:{" "}
                                    {application.situationFamiliale}
                                </Typography>
                            </>
                        )}

                        {application.urgencyPhoneNumber && (
                            <>
                                <Divider sx={{ marginY: 2 }} />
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
                            </>
                        )}

                        {application.experiences.length > 0 && (
                            <>
                                <Divider sx={{ marginY: 2 }} />
                                <Typography variant="h6" gutterBottom>
                                    Job Experiences
                                </Typography>
                                <List dense component="nav">
                                    {application.experiences.map((exp) => (
                                        <ListItem
                                            key={exp._id}
                                            button
                                            component={Link}
                                            to={`/experiences/${exp._id}`}
                                        >
                                            <ListItemText
                                                primary={`${exp.poste} at ${exp.societe}`}
                                                secondary={`Duration: ${
                                                    exp.duree
                                                }, Missions: ${exp.missions.slice(
                                                    0,
                                                    30
                                                )}...`}
                                            />
                                        </ListItem>
                                    ))}
                                </List>
                            </>
                        )}

                        {application.experiences.length > 0 && (
                            <>
                                <Divider sx={{ marginY: 2 }} />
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
                            </>
                        )}

                        {application.stages.length > 0 && (
                            <>
                                <Divider sx={{ marginY: 2 }} />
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
                            </>
                        )}

                        {application.children.length > 0 && (
                            <>
                                <Divider sx={{ marginY: 2 }} />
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
                            </>
                        )}
                    </CardContent>
                </Card>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        htmlFor="Nationality"
                        mb="5px"
                    >
                        Nationality
                    </Typography>
                    <CustomTextField
                        id="Nationality"
                        fullWidth
                        value={formData.nationality}
                        onChange={(e: any) =>
                            handleFieldChange("nationality", e.target.value)
                        }
                    />
                </Box>

                <TextField
                    fullWidth
                    label="Birth Date"
                    type="date"
                    value={formData.birthDate}
                    onChange={(e) =>
                        handleFieldChange("birthDate", e.target.value)
                    }
                    InputLabelProps={{ shrink: true }}
                />
                <TextField
                    fullWidth
                    label="Birth Place"
                    value={formData.birthPlace}
                    onChange={(e) =>
                        handleFieldChange("birthPlace", e.target.value)
                    }
                />
                {/* Add more fields similarly */}
                <FormControlLabel
                    control={
                        <Checkbox
                            checked={formData.militaryStatus}
                            onChange={(e) =>
                                handleFieldChange(
                                    "militaryStatus",
                                    e.target.checked
                                )
                            }
                        />
                    }
                    label="Military Status"
                />
                <TextField
                    fullWidth
                    label="Military Date"
                    type="date"
                    value={formData.militaryDate}
                    onChange={(e) =>
                        handleFieldChange("militaryDate", e.target.value)
                    }
                    InputLabelProps={{ shrink: true }}
                />
                {/* Family and urgency details */}
                <TextField
                    fullWidth
                    label="Father's Name"
                    value={formData.fatherName}
                    onChange={(e) =>
                        handleFieldChange("fatherName", e.target.value)
                    }
                />
                <TextField
                    fullWidth
                    label="Mother's Name"
                    value={formData.motherName}
                    onChange={(e) =>
                        handleFieldChange("motherName", e.target.value)
                    }
                />
                {/* Add fields for skills */}
                <Select
                    fullWidth
                    label="Excel Skill Level"
                    value={formData.excel}
                    onChange={(e) => handleFieldChange("excel", e.target.value)}
                >
                    <MenuItem value="Basique">Basique</MenuItem>
                    <MenuItem value="Bonne">Bonne</MenuItem>
                    <MenuItem value="Excellente">Excellente</MenuItem>
                </Select>
                <Button onClick={() => handleAddItem("stages")}>
                    Add Stage
                </Button>
                {formData.stages.map((stage, index) => (
                    <div key={index}>
                        <TextField
                            fullWidth
                            label="Stage Establishment"
                            value={stage.etablissemnt || ""}
                            onChange={(e) =>
                                handleItemChange(
                                    "stages",
                                    index,
                                    "etablissemnt",
                                    e.target.value
                                )
                            }
                        />
                        <TextField
                            fullWidth
                            label="Stage Position"
                            value={stage.poste || ""}
                            onChange={(e) =>
                                handleItemChange(
                                    "stages",
                                    index,
                                    "poste",
                                    e.target.value
                                )
                            }
                        />
                        {/* Similarly add more fields for each sub-item */}
                    </div>
                ))}

                <Button onClick={handleSubmit} variant="contained">
                    Submit
                </Button>
            </Container>
            <Footer />
        </PageContainer>
    );
};

export default CompleteApplication;
