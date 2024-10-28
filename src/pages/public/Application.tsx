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
                    label="CIN"
                    value={formData.CIN}
                    onChange={(e) => handleFieldChange("CIN", e.target.value)}
                />
                <TextField
                    fullWidth
                    label="CIN Place"
                    value={formData.CINplace}
                    onChange={(e) =>
                        handleFieldChange("CINplace", e.target.value)
                    }
                />
                <TextField
                    fullWidth
                    label="CIN Date"
                    type="date"
                    value={formData.CINdate}
                    onChange={(e) =>
                        handleFieldChange("CINdate", e.target.value)
                    }
                    InputLabelProps={{ shrink: true }}
                />
                <TextField
                    fullWidth
                    label="Address"
                    value={formData.address}
                    onChange={(e) =>
                        handleFieldChange("address", e.target.value)
                    }
                />
                <TextField
                    fullWidth
                    label="Zipcode"
                    value={formData.zipcode}
                    onChange={(e) =>
                        handleFieldChange("zipcode", e.target.value)
                    }
                />
                <TextField
                    fullWidth
                    label="Phone Number 2"
                    value={formData.phoneNumber2}
                    onChange={(e) =>
                        handleFieldChange("phoneNumber2", e.target.value)
                    }
                />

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
                    label="Driving License Type"
                    value={formData.drivingLicenseType}
                    onChange={(e) =>
                        handleFieldChange("drivingLicenseType", e.target.value)
                    }
                />
                <Select
                    fullWidth
                    label="Situation Familiale"
                    value={formData.situationFamiliale}
                    onChange={(e) =>
                        handleFieldChange("situationFamiliale", e.target.value)
                    }
                >
                    <MenuItem value="Celibataire">Celibataire</MenuItem>
                    <MenuItem value="Fiancé">Fiancé</MenuItem>
                    <MenuItem value="Marié">Marié</MenuItem>
                    <MenuItem value="Divorcé">Divorcé</MenuItem>
                    <MenuItem value="Veuf">Veuf</MenuItem>
                </Select>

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

                {/* Skills dropdowns */}
                <Select
                    fullWidth
                    label="Word Skill Level"
                    value={formData.word}
                    onChange={(e) => handleFieldChange("word", e.target.value)}
                >
                    <MenuItem value="Basique">Basique</MenuItem>
                    <MenuItem value="Bonne">Bonne</MenuItem>
                    <MenuItem value="Excellente">Excellente</MenuItem>
                </Select>

                {/* Emergency contact */}
                <TextField
                    fullWidth
                    label="Urgency Contact Full Name"
                    value={formData.urgencyFullName}
                    onChange={(e) =>
                        handleFieldChange("urgencyFullName", e.target.value)
                    }
                />
                <TextField
                    fullWidth
                    label="Urgency Contact Status"
                    value={formData.urgencyStatus}
                    onChange={(e) =>
                        handleFieldChange("urgencyStatus", e.target.value)
                    }
                />

                {/* Excel */}
                <Select
                    fullWidth
                    label="Excel"
                    value={formData.excel}
                    onChange={(e) => handleFieldChange("excel", e.target.value)}
                >
                    <MenuItem value="Basique">Basique</MenuItem>
                    <MenuItem value="Bonne">Bonne</MenuItem>
                    <MenuItem value="Excellente">Excellente</MenuItem>
                </Select>

                {/* word */}
                <Select
                    fullWidth
                    label="Word"
                    value={formData.word}
                    onChange={(e) => handleFieldChange("word", e.target.value)}
                >
                    <MenuItem value="Basique">Basique</MenuItem>
                    <MenuItem value="Bonne">Bonne</MenuItem>
                    <MenuItem value="Excellente">Excellente</MenuItem>
                </Select>

                {/* powerPoint */}
                <Select
                    fullWidth
                    label="Power Point"
                    value={formData.powerPoint}
                    onChange={(e) =>
                        handleFieldChange("powerPoint", e.target.value)
                    }
                >
                    <MenuItem value="Basique">Basique</MenuItem>
                    <MenuItem value="Bonne">Bonne</MenuItem>
                    <MenuItem value="Excellente">Excellente</MenuItem>
                </Select>

                {/* arabe */}
                <Select
                    fullWidth
                    label="Power Point"
                    value={formData.arabe}
                    onChange={(e) => handleFieldChange("arabe", e.target.value)}
                >
                    <MenuItem value="Basique">Basique</MenuItem>
                    <MenuItem value="Bonne">Bonne</MenuItem>
                    <MenuItem value="Excellente">Excellente</MenuItem>
                </Select>

                {/* francais */}
                <Select
                    fullWidth
                    label="Power Point"
                    value={formData.francais}
                    onChange={(e) =>
                        handleFieldChange("francais", e.target.value)
                    }
                >
                    <MenuItem value="Basique">Basique</MenuItem>
                    <MenuItem value="Bonne">Bonne</MenuItem>
                    <MenuItem value="Excellente">Excellente</MenuItem>
                </Select>

                {/* anglais */}
                <Select
                    fullWidth
                    label="Power Point"
                    value={formData.anglais}
                    onChange={(e) =>
                        handleFieldChange("anglais", e.target.value)
                    }
                >
                    <MenuItem value="Basique">Basique</MenuItem>
                    <MenuItem value="Bonne">Bonne</MenuItem>
                    <MenuItem value="Excellente">Excellente</MenuItem>
                </Select>

                {/* Stages (Nested Array) */}
                <Button onClick={() => handleAddItem("stages")}>
                    Add Stage
                </Button>
                {formData.stages.map((stage, index) => (
                    <Box key={index}>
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
                        <TextField
                            fullWidth
                            label="Periode"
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
                <Button onClick={() => handleAddItem("stages")}>
                    Add Child
                </Button>
                {formData.children.map((child, index) => (
                    <Box key={index}>
                        <TextField
                            fullWidth
                            label="Birthday"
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

                        <TextField
                            fullWidth
                            label="Place"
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

                        <TextField
                            fullWidth
                            label="School"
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
                <Button onClick={() => handleAddItem("stages")}>
                    Add Formation
                </Button>
                {formData.formations.map((formation, index) => (
                    <Box key={index}>
                        <TextField
                            fullWidth
                            label="Etablissement"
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

                        <TextField
                            fullWidth
                            label="Diploma"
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

                        <TextField
                            fullWidth
                            label="Graduation Year"
                            value={formation.graduationYear}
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
                <Button onClick={() => handleAddItem("stages")}>
                    Add Experience
                </Button>
                {formData.experiences.map((exp, index) => (
                    <Box key={index}>
                        <TextField
                            fullWidth
                            label="Societe"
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

                        <TextField
                            fullWidth
                            label="Poste"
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

                        <TextField
                            fullWidth
                            label="Missions"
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

                        <TextField
                            fullWidth
                            label="Duree"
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
                        <Select
                            fullWidth
                            label="Contract Type"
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

                        <TextField
                            fullWidth
                            label="Salary"
                            value={exp.salary}
                            onChange={(e) =>
                                handleItemChange(
                                    "experiences",
                                    index,
                                    "salary",
                                    e.target.value
                                )
                            }
                        />

                        <TextField
                            fullWidth
                            label="Departure"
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
                <TextField
                    fullWidth
                    label="Quelle est l'experience qui vous a le plus marqué ? Expliquer pourqoui"
                    value={formData.Q1}
                    onChange={(e) => handleFieldChange("Q1", e.target.value)}
                />
                <TextField
                    fullWidth
                    label="Acceptez-vous des déplacements (durée et fréquence) ?"
                    value={formData.Q2}
                    onChange={(e) => handleFieldChange("Q2", e.target.value)}
                />
                <TextField
                    fullWidth
                    label="Rémunération mensuelle nette souhaitée"
                    value={formData.Q3}
                    onChange={(e) => handleFieldChange("Q3", e.target.value)}
                />
                <TextField
                    fullWidth
                    label="Avez-vous des parents ou relations dans la société ?"
                    value={formData.Q4}
                    onChange={(e) => handleFieldChange("Q4", e.target.value)}
                />
                <TextField
                    fullWidth
                    label="Quels sont vos occupations en dehors de la vie  professionnelle (Loisirs) ?"
                    value={formData.Q5}
                    onChange={(e) => handleFieldChange("Q5", e.target.value)}
                />
                <TextField
                    fullWidth
                    label="Problème de santé ?"
                    value={formData.Q6}
                    onChange={(e) => handleFieldChange("Q6", e.target.value)}
                />
                <TextField
                    fullWidth
                    label="Maladie chronique ?"
                    value={formData.Q7}
                    onChange={(e) => handleFieldChange("Q7", e.target.value)}
                />
                <TextField
                    fullWidth
                    label="Quel est le medicament que vou prenez ?"
                    value={formData.Q8}
                    onChange={(e) => handleFieldChange("Q8", e.target.value)}
                />

                {/* Smoking habit dropdown */}
                <Select
                    fullWidth
                    label="Smoking"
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

                <Button onClick={handleSubmit} variant="contained">
                    Submit
                </Button>
            </Container>
            <Footer />
        </PageContainer>
    );
};

export default CompleteApplication;
