import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    RadioGroup,
    FormControlLabel,
    Radio,
    Button,
    Container,
    Card,
    CardContent,
    Box,
    Grid,
    Typography,
} from "@mui/material";
import SideNav from "../../components/layout/SideNav";
import Header from "../../components/login/header";
import CreateOffer from "../../pages/Dashboard/CreateOffer";
import axios from "axios";

const Dashboard = () => {
    const [jobOffers, setJobOffers] = useState([
        {
            _id: 0,
            title: "",
            description: "",
            numberOfPeopleWanted: 0,
            tags: [],
        },
    ]);
    const [editDialogOpen, setEditDialogOpen] = useState(false);
    const [editFirstDialogOpen, setEditFirstDialogOpen] = useState(false);

    const [currentOffer, setCurrentOffer] = useState({
        _id: 0,
        title: "",
        description: "",
        numberOfPeopleWanted: "",
        tags: [],
    });

    const navigate = useNavigate();

    const fetchJobOffers = async () => {
        try {
            const response = await axios.get(
                "http://localhost:3000/api/jobOffer"
            );
            setJobOffers(response.data);
        } catch (error) {
            console.error("Error fetching job offers:", error);
        }
    };

    useEffect(() => {
        fetchJobOffers();
    }, []);

    const handleView = (id: number) => {
        navigate(`/jobOffer/${id}`);
    };

    const handleEdit = (offer: any) => {
        setCurrentOffer(offer); // Set the current offer to be edited
        setEditDialogOpen(true); // Open the dialog
    };

    const handleTagChange = (event: any) => {
        const selectedTag = event.target.value;
        setCurrentOffer((prev) => ({
            ...prev,
            tags: [...prev.tags, selectedTag],
        }));
    };

    const handleSave = async () => {
        try {
            await axios.put(
                `http://localhost:3000/api/jobOffer/${currentOffer._id}`,
                currentOffer
            );
            setEditDialogOpen(false);
            fetchJobOffers();
        } catch (error) {
            console.error("Error updating job offer:", error);
        }
    };

    return (
        <>
            <Container style={{ display: "flex", flexDirection: "column" }}>
                <Typography variant="h4" gutterBottom>
                    Job Offers
                </Typography>
                <SideNav />
                <Button
                    size="small"
                    variant="contained"
                    color="secondary"
                    sx={{
                        margin: "30px",
                    }}
                    onClick={() => {
                        setEditFirstDialogOpen(true);
                    }}
                >
                    Create
                </Button>
                <Container
                    maxWidth="lg"
                    sx={{ display: "flex", justifyContent: "center" }}
                >
                    <Box
                        sx={{
                            display: "flex",
                            flexDirection: "column",
                            width: "100%",
                            gap: "20px",
                        }}
                    >
                        {jobOffers.map((offer) => (
                            <Grid item xs={12} sm={6} md={4} key={offer._id}>
                                <Card>
                                    <CardContent>
                                        <Typography variant="h4">
                                            {offer.title}
                                        </Typography>
                                        {offer.description ? (
                                            <Typography variant="body2">
                                                {offer.description}
                                            </Typography>
                                        ) : (
                                            <Typography
                                                variant="body2"
                                                color="textSecondary"
                                            >
                                                No description available
                                            </Typography>
                                        )}
                                        <Typography
                                            variant="caption"
                                            display="block"
                                            gutterBottom
                                        >
                                            People wanted:{" "}
                                            {offer.numberOfPeopleWanted}
                                        </Typography>
                                        {offer.tags &&
                                            offer.tags.map((tag, index) => (
                                                <Typography
                                                    variant="caption"
                                                    display="block"
                                                    gutterBottom
                                                >
                                                    {offer.tags[index]}
                                                </Typography>
                                            ))}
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
                                                onClick={() =>
                                                    handleView(offer._id)
                                                }
                                            >
                                                View
                                            </Button>
                                            <Button
                                                size="small"
                                                color="secondary"
                                                onClick={() => {
                                                    handleEdit(offer);
                                                }}
                                            >
                                                Edit
                                            </Button>
                                        </div>
                                    </CardContent>
                                </Card>
                            </Grid>
                        ))}
                    </Box>
                </Container>
            </Container>
            <footer>
                <Header />
            </footer>

            <Dialog
                open={editDialogOpen}
                onClose={() => setEditDialogOpen(false)}
            >
                <DialogTitle>Edit Job Offer</DialogTitle>
                <DialogContent>
                    <TextField
                        label="Title"
                        fullWidth
                        value={currentOffer.title}
                        onChange={(e) =>
                            setCurrentOffer({
                                ...currentOffer,
                                title: e.target.value,
                            })
                        }
                        margin="dense"
                    />
                    <TextField
                        label="Description"
                        fullWidth
                        multiline
                        value={currentOffer.description}
                        onChange={(e) =>
                            setCurrentOffer({
                                ...currentOffer,
                                description: e.target.value,
                            })
                        }
                        margin="dense"
                    />
                    <TextField
                        label="Number of People Wanted"
                        fullWidth
                        type="number"
                        value={currentOffer.numberOfPeopleWanted}
                        onChange={(e) =>
                            setCurrentOffer({
                                ...currentOffer,
                                numberOfPeopleWanted: e.target.value,
                            })
                        }
                        margin="dense"
                    />
                    <RadioGroup
                        value={currentOffer.tags}
                        onChange={handleTagChange}
                    >
                        {["IIT", "ISB", "ISA", "NAU"].map((tag) => (
                            <FormControlLabel
                                key={tag}
                                value={tag}
                                control={<Radio />}
                                label={tag}
                            />
                        ))}
                    </RadioGroup>
                    <Grid item xs={12}>
                        <Button
                            color="primary"
                            variant="contained"
                            fullWidth
                            onClick={handleSave}
                        >
                            Confirm
                        </Button>
                    </Grid>
                </DialogContent>
            </Dialog>

            <Dialog
                open={editFirstDialogOpen}
                onClose={() => setEditFirstDialogOpen(false)}
            >
                <DialogTitle>Create Job Offer</DialogTitle>
                <DialogContent>
                    <CreateOffer
                        setEditFirstDialogOpen={setEditFirstDialogOpen}
                    />
                </DialogContent>
                <DialogActions></DialogActions>
            </Dialog>
        </>
    );
};

export default Dashboard;
