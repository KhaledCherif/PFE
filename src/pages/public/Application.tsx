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
    IconBriefcase,
    IconCalendar,
    IconChessFilled,
    IconClipboardList,
    IconGlobe,
    IconHome,
    IconMail,
    IconPhone,
    IconSchool,
} from "@tabler/icons-react";
import dayjs from "dayjs";

const applicationData = {
    firstName: "",
    lastName: "",
    email: "",
    nationality: "",
    status: "",
    birthDate: "",
    birthPlace: "",
    CIN: "",
    CINplace: "",
    CINdate: "",
    address: "",
    zipcode: "",
    phoneNumber1: "",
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
    stages: [
        {
            _id: "",
            etablissemnt: "",
            poste: "",
            periode: "",
        },
    ],
    formations: [
        {
            _id: "",
            etablissement: "",
            diploma: "",
            graduationYear: 0,
        },
    ],
    children: [
        {
            _id: "",
            date: "",
            place: "",
            school: "",
        },
    ],
    experiences: [
        {
            _id: "",
            societe: "",
            poste: "",
            missions: "",
            duree: "",
            contractType: "",
            salary: 0,
            departure: "",
        },
    ],
};
const FormData = {
    nationality: "",
    status: "Pending",
    birthDate: "",
    birthPlace: "",
    CIN: "",
    CINplace: "",
    CINdate: "",
    address: "",
    zipcode: "",
    phoneNumber1: "",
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
    stages: [
        {
            etablissemnt: "",
            poste: "",
            periode: "",
        },
    ],
    formations: [
        {
            etablissement: "",
            diploma: "",
            graduationYear: 0,
        },
    ],
    children: [
        {
            date: "",
            place: "",
            school: "",
        },
    ],
    experiences: [
        {
            societe: "",
            poste: "",
            missions: "",
            duree: "",
            contractType: "",
            salary: 0,
            departure: "",
        },
    ],
};

const CompleteApplication = () => {
    const { id } = useParams();
    const [application, setApplication] = useState(applicationData);
    const [open, setOpen] = useState(false);

    const [formData, setFormData] = useState(FormData);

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

    const handleItemChange = (arrayField, index, subField, value) => {
        setFormData((prev) => {
            const updatedArray = [...prev[arrayField]];
            updatedArray[index] = {
                ...updatedArray[index],
                [subField]: value,
            };
            return { ...prev, [arrayField]: updatedArray };
        });
    };

    const handleAddItem = (field) => {
        setFormData((prev) => ({
            ...prev,
            [field]: [...prev[field], {}],
        }));
    };

    const handleFieldChange = (field, value) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    // const handleItemChange = (field, value) => {
    //     setFormData((prev) => ({
    //         ...prev,
    //         [field]: value,
    //     }));
    // };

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

                        <Divider sx={{ marginY: 2 }} />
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

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Nationality
                    </Typography>
                    <TextField
                        fullWidth
                        value={formData.nationality}
                        onChange={(e) =>
                            handleFieldChange("nationality", e.target.value)
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Birth Date
                    </Typography>
                    <TextField
                        fullWidth
                        type="date"
                        value={formData.birthDate}
                        onChange={(e) =>
                            handleFieldChange("birthDate", e.target.value)
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        CIN
                    </Typography>
                    <TextField
                        fullWidth
                        value={formData.CIN}
                        onChange={(e) =>
                            handleFieldChange("CIN", e.target.value)
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        CIN Place
                    </Typography>
                    <TextField
                        fullWidth
                        value={formData.CINplace}
                        onChange={(e) =>
                            handleFieldChange("CINplace", e.target.value)
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        CIN Date
                    </Typography>
                    <TextField
                        fullWidth
                        type="date"
                        value={formData.CINdate}
                        onChange={(e) =>
                            handleFieldChange("CINdate", e.target.value)
                        }
                        InputLabelProps={{ shrink: true }}
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Address
                    </Typography>
                    <TextField
                        fullWidth
                        value={formData.address}
                        onChange={(e) =>
                            handleFieldChange("address", e.target.value)
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Zipcode
                    </Typography>
                    <TextField
                        fullWidth
                        value={formData.zipcode}
                        onChange={(e) =>
                            handleFieldChange("zipcode", e.target.value)
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Phone Number 2
                    </Typography>
                    <TextField
                        fullWidth
                        value={formData.phoneNumber2}
                        onChange={(e) =>
                            handleFieldChange("phoneNumber2", e.target.value)
                        }
                    />
                </Box>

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
                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Driving License Type
                    </Typography>
                    <TextField
                        fullWidth
                        value={formData.drivingLicenseType}
                        onChange={(e) =>
                            handleFieldChange(
                                "drivingLicenseType",
                                e.target.value
                            )
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Situation Familiale
                    </Typography>
                    <Select
                        fullWidth
                        value={formData.situationFamiliale}
                        onChange={(e) =>
                            handleFieldChange(
                                "situationFamiliale",
                                e.target.value
                            )
                        }
                    >
                        <MenuItem value="Celibataire">Celibataire</MenuItem>
                        <MenuItem value="Fiancé">Fiancé</MenuItem>
                        <MenuItem value="Marié">Marié</MenuItem>
                        <MenuItem value="Divorcé">Divorcé</MenuItem>
                        <MenuItem value="Veuf">Veuf</MenuItem>
                    </Select>
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Father's Name
                    </Typography>
                    <TextField
                        fullWidth
                        value={formData.fatherName}
                        onChange={(e) =>
                            handleFieldChange("fatherName", e.target.value)
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Mother's Name
                    </Typography>
                    <TextField
                        fullWidth
                        value={formData.motherName}
                        onChange={(e) =>
                            handleFieldChange("motherName", e.target.value)
                        }
                    />
                </Box>

                {/* Skills dropdowns */}
                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Word Skill Level
                    </Typography>
                    <Select
                        fullWidth
                        value={formData.word}
                        onChange={(e) =>
                            handleFieldChange("word", e.target.value)
                        }
                    >
                        <MenuItem value="Basique">Basique</MenuItem>
                        <MenuItem value="Bonne">Bonne</MenuItem>
                        <MenuItem value="Excellente">Excellente</MenuItem>
                    </Select>
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Urgency Contact Full Name
                    </Typography>
                    <TextField
                        fullWidth
                        value={formData.urgencyFullName}
                        onChange={(e) =>
                            handleFieldChange("urgencyFullName", e.target.value)
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Urgency Contact Status
                    </Typography>
                    <TextField
                        fullWidth
                        value={formData.urgencyStatus}
                        onChange={(e) =>
                            handleFieldChange("urgencyStatus", e.target.value)
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Excel
                    </Typography>
                    <Select
                        fullWidth
                        value={formData.excel}
                        onChange={(e) =>
                            handleFieldChange("excel", e.target.value)
                        }
                    >
                        <MenuItem value="Basique">Basique</MenuItem>
                        <MenuItem value="Bonne">Bonne</MenuItem>
                        <MenuItem value="Excellente">Excellente</MenuItem>
                    </Select>
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Word
                    </Typography>
                    <Select
                        fullWidth
                        value={formData.word}
                        onChange={(e) =>
                            handleFieldChange("word", e.target.value)
                        }
                    >
                        <MenuItem value="Basique">Basique</MenuItem>
                        <MenuItem value="Bonne">Bonne</MenuItem>
                        <MenuItem value="Excellente">Excellente</MenuItem>
                    </Select>
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Power Point
                    </Typography>
                    <Select
                        fullWidth
                        value={formData.powerPoint}
                        onChange={(e) =>
                            handleFieldChange("powerPoint", e.target.value)
                        }
                    >
                        <MenuItem value="Basique">Basique</MenuItem>
                        <MenuItem value="Bonne">Bonne</MenuItem>
                        <MenuItem value="Excellente">Excellente</MenuItem>
                    </Select>
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Arabe
                    </Typography>
                    <Select
                        fullWidth
                        value={formData.arabe}
                        onChange={(e) =>
                            handleFieldChange("arabe", e.target.value)
                        }
                    >
                        <MenuItem value="Basique">Basique</MenuItem>
                        <MenuItem value="Bonne">Bonne</MenuItem>
                        <MenuItem value="Excellente">Excellente</MenuItem>
                    </Select>
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Français
                    </Typography>
                    <Select
                        fullWidth
                        value={formData.francais}
                        onChange={(e) =>
                            handleFieldChange("francais", e.target.value)
                        }
                    >
                        <MenuItem value="Basique">Basique</MenuItem>
                        <MenuItem value="Bonne">Bonne</MenuItem>
                        <MenuItem value="Excellente">Excellente</MenuItem>
                    </Select>
                </Box>
                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Anglais
                    </Typography>
                    <Select
                        fullWidth
                        value={formData.anglais}
                        onChange={(e) =>
                            handleFieldChange("anglais", e.target.value)
                        }
                    >
                        <MenuItem value="Basique">Basique</MenuItem>
                        <MenuItem value="Bonne">Bonne</MenuItem>
                        <MenuItem value="Excellente">Excellente</MenuItem>
                    </Select>
                </Box>

                {/* Stages (Nested Array) */}
                <Button
                    onClick={() => handleAddItem("stages")}
                    variant="contained"
                    sx={{ borderRadius: "10px" }}
                >
                    Add Stage
                </Button>
                {formData.stages.map((stage, index) => (
                    <Box key={index} mb={2}>
                        <Typography
                            variant="subtitle1"
                            fontWeight={600}
                            component="label"
                            mb="5px"
                        >
                            Stage Establishment
                        </Typography>
                        <TextField
                            fullWidth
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

                        <Typography
                            variant="subtitle1"
                            fontWeight={600}
                            component="label"
                            mb="5px"
                        >
                            Stage Position
                        </Typography>
                        <TextField
                            fullWidth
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

                        <Typography
                            variant="subtitle1"
                            fontWeight={600}
                            component="label"
                            mb="5px"
                        >
                            Periode
                        </Typography>
                        <TextField
                            fullWidth
                            value={stage.periode || ""}
                            onChange={(e) =>
                                handleItemChange(
                                    "stages",
                                    index,
                                    "periode",
                                    e.target.value
                                )
                            }
                        />
                    </Box>
                ))}

                {/* Children (Nested Array) */}
                <Button
                    onClick={() => handleAddItem("children")}
                    sx={{ borderRadius: "10px" }}
                    variant="contained"
                >
                    Add Child
                </Button>
                {formData.children.map((child, index) => (
                    <Box key={index} mb={2}>
                        <Typography
                            variant="subtitle1"
                            fontWeight={600}
                            component="label"
                            mb="5px"
                        >
                            Birthday
                        </Typography>
                        <TextField
                            fullWidth
                            value={child.date}
                            type="date"
                            onChange={(e) =>
                                handleItemChange(
                                    "children",
                                    index,
                                    "date",
                                    e.target.value
                                )
                            }
                        />

                        <Typography
                            variant="subtitle1"
                            fontWeight={600}
                            component="label"
                            mb="5px"
                        >
                            Place
                        </Typography>
                        <TextField
                            fullWidth
                            value={child.place || ""}
                            onChange={(e) =>
                                handleItemChange(
                                    "children",
                                    index,
                                    "place",
                                    e.target.value
                                )
                            }
                        />

                        <Typography
                            variant="subtitle1"
                            fontWeight={600}
                            component="label"
                            mb="5px"
                        >
                            School
                        </Typography>
                        <TextField
                            fullWidth
                            value={child.school || ""}
                            onChange={(e) =>
                                handleItemChange(
                                    "children",
                                    index,
                                    "school",
                                    e.target.value
                                )
                            }
                        />
                    </Box>
                ))}

                {/* formations (Nested Array) */}
                <Button
                    onClick={() => handleAddItem("formations")}
                    variant="contained"
                    sx={{ borderRadius: "10px" }}
                >
                    Add Formation
                </Button>
                {formData.formations.map((formation, index) => (
                    <Box key={index} mb={2}>
                        <Typography
                            variant="subtitle1"
                            fontWeight={600}
                            component="label"
                            mb="5px"
                        >
                            Etablissement
                        </Typography>
                        <TextField
                            fullWidth
                            value={formation.etablissement || ""}
                            onChange={(e) =>
                                handleItemChange(
                                    "formations",
                                    index,
                                    "etablissement",
                                    e.target.value
                                )
                            }
                        />

                        <Typography
                            variant="subtitle1"
                            fontWeight={600}
                            component="label"
                            mb="5px"
                        >
                            Diploma
                        </Typography>
                        <TextField
                            fullWidth
                            value={formation.diploma || ""}
                            onChange={(e) =>
                                handleItemChange(
                                    "formations",
                                    index,
                                    "diploma",
                                    e.target.value
                                )
                            }
                        />

                        <Typography
                            variant="subtitle1"
                            fontWeight={600}
                            component="label"
                            mb="5px"
                        >
                            Graduation Year
                        </Typography>
                        <TextField
                            fullWidth
                            value={formation.graduationYear || ""}
                            onChange={(e) =>
                                handleItemChange(
                                    "formations",
                                    index,
                                    "graduationYear",
                                    e.target.value
                                )
                            }
                        />
                    </Box>
                ))}

                {/* experiences (Nested Array) */}
                <Button
                    onClick={() => handleAddItem("experiences")}
                    variant="contained"
                    sx={{ borderRadius: "10px" }}
                >
                    Add Experience
                </Button>
                {formData.experiences.map((exp, index) => (
                    <Box key={index} mb={2}>
                        <Typography
                            variant="subtitle1"
                            fontWeight={600}
                            component="label"
                            mb="5px"
                        >
                            Societe
                        </Typography>
                        <TextField
                            fullWidth
                            value={exp.societe || ""}
                            onChange={(e) =>
                                handleItemChange(
                                    "experiences",
                                    index,
                                    "societe",
                                    e.target.value
                                )
                            }
                        />

                        <Typography
                            variant="subtitle1"
                            fontWeight={600}
                            component="label"
                            mb="5px"
                        >
                            Poste
                        </Typography>
                        <TextField
                            fullWidth
                            value={exp.poste || ""}
                            onChange={(e) =>
                                handleItemChange(
                                    "experiences",
                                    index,
                                    "poste",
                                    e.target.value
                                )
                            }
                        />

                        <Typography
                            variant="subtitle1"
                            fontWeight={600}
                            component="label"
                            mb="5px"
                        >
                            Missions
                        </Typography>
                        <TextField
                            fullWidth
                            value={exp.missions || ""}
                            onChange={(e) =>
                                handleItemChange(
                                    "experiences",
                                    index,
                                    "missions",
                                    e.target.value
                                )
                            }
                        />

                        <Typography
                            variant="subtitle1"
                            fontWeight={600}
                            component="label"
                            mb="5px"
                        >
                            Duree
                        </Typography>
                        <TextField
                            fullWidth
                            value={exp.duree || ""}
                            onChange={(e) =>
                                handleItemChange(
                                    "experiences",
                                    index,
                                    "duree",
                                    e.target.value
                                )
                            }
                        />

                        <Typography
                            variant="subtitle1"
                            fontWeight={600}
                            component="label"
                            mb="5px"
                        >
                            Contract Type
                        </Typography>
                        <Select
                            fullWidth
                            value={exp.contractType || ""}
                            onChange={(e) =>
                                handleItemChange(
                                    "experiences",
                                    index,
                                    "contractType",
                                    e.target.value
                                )
                            }
                        >
                            <MenuItem value="CDI">CDI</MenuItem>
                            <MenuItem value="CDD">CDD</MenuItem>
                            <MenuItem value="Freelance">Freelance</MenuItem>
                            <MenuItem value="Stage">Stage</MenuItem>
                        </Select>

                        <Typography
                            variant="subtitle1"
                            fontWeight={600}
                            component="label"
                            mb="5px"
                        >
                            Salary
                        </Typography>
                        <TextField
                            fullWidth
                            value={exp.salary || ""}
                            onChange={(e) =>
                                handleItemChange(
                                    "experiences",
                                    index,
                                    "salary",
                                    e.target.value
                                )
                            }
                        />

                        <Typography
                            variant="subtitle1"
                            fontWeight={600}
                            component="label"
                            mb="5px"
                        >
                            Departure
                        </Typography>
                        <TextField
                            fullWidth
                            value={exp.departure || ""}
                            onChange={(e) =>
                                handleItemChange(
                                    "experiences",
                                    index,
                                    "departure",
                                    e.target.value
                                )
                            }
                        />
                    </Box>
                ))}

                {/* Additional Questions */}
                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Quelle est l'experience qui vous a le plus marqué ?
                        Expliquer pourquoi
                    </Typography>
                    <TextField
                        fullWidth
                        value={formData.Q1}
                        onChange={(e) =>
                            handleFieldChange("Q1", e.target.value)
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Acceptez-vous des déplacements (durée et fréquence) ?
                    </Typography>
                    <TextField
                        fullWidth
                        value={formData.Q2}
                        onChange={(e) =>
                            handleFieldChange("Q2", e.target.value)
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Rémunération mensuelle nette souhaitée
                    </Typography>
                    <TextField
                        fullWidth
                        value={formData.Q3}
                        onChange={(e) =>
                            handleFieldChange("Q3", e.target.value)
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Avez-vous des parents ou relations dans la société ?
                    </Typography>
                    <TextField
                        fullWidth
                        value={formData.Q4}
                        onChange={(e) =>
                            handleFieldChange("Q4", e.target.value)
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Quels sont vos occupations en dehors de la vie
                        professionnelle (Loisirs) ?
                    </Typography>
                    <TextField
                        fullWidth
                        value={formData.Q5}
                        onChange={(e) =>
                            handleFieldChange("Q5", e.target.value)
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Problème de santé ?
                    </Typography>
                    <TextField
                        fullWidth
                        value={formData.Q6}
                        onChange={(e) =>
                            handleFieldChange("Q6", e.target.value)
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Maladie chronique ?
                    </Typography>
                    <TextField
                        fullWidth
                        value={formData.Q7}
                        onChange={(e) =>
                            handleFieldChange("Q7", e.target.value)
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Quel est le médicament que vous prenez ?
                    </Typography>
                    <TextField
                        fullWidth
                        value={formData.Q8}
                        onChange={(e) =>
                            handleFieldChange("Q8", e.target.value)
                        }
                    />
                </Box>

                {/* Smoking habit dropdown */}
                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        mb="5px"
                    >
                        Smoking
                    </Typography>
                    <Select
                        fullWidth
                        value={formData.smoking}
                        onChange={(e) =>
                            handleFieldChange("smoking", e.target.value)
                        }
                    >
                        <MenuItem value="Beaucoup">Beaucoup</MenuItem>
                        <MenuItem value="Occasionnellement">
                            Occasionnellement
                        </MenuItem>
                        <MenuItem value="Pas du tout">Pas du tout</MenuItem>
                    </Select>
                </Box>

                <Button
                    onClick={handleSubmit}
                    variant="contained"
                    sx={{ borderRadius: "10px" }}
                >
                    Submit
                </Button>
            </Container>
            <Footer />
        </PageContainer>
    );
};

export default CompleteApplication;
