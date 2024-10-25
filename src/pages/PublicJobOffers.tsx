import React, { useState, useEffect } from "react";
import {
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Button,
    TextField,
    List,
    Grid,
    Card,
    Typography,
    CardContent,
    Container,
} from "@mui/material";
import axios from "axios";

const PublicJobOffers = () => {
    const [jobOffers, setJobOffers] = useState([]);
    const [open, setOpen] = useState(false);
    const [applicationData, setApplicationData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber1: "",
    });
    const [selectedJobOffer, setSelectedJobOffer] = useState(null);

    useEffect(() => {
        const fetchJobOffers = async () => {
            const response = await axios.get(
                "http://localhost:3000/api/jobOffer"
            );
            setJobOffers(response.data);
        };
        fetchJobOffers();
    }, []);

    const handleApply = async () => {
        try {
            const applicationPayload = {
                ...applicationData,
                jobOffer: selectedJobOffer._id,
            };
            await axios.post(
                "http://localhost:3000/api/application/initial",
                applicationPayload
            );
            setOpen(false);
            setApplicationData({
                firstName: "wissem",
                lastName: "hajbi",
                email: "wissemhajbi2002@gmail.com",
                phoneNumber1: "+1234567890",
            });
        } catch (error) {
            console.error("Application submission failed", error);
        }
    };

    return (
        <Container style={{ display: "flex", flexDirection: "column" }}>
            <h2>Job Offers</h2>
            <List>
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
                                    People wanted: {offer.numberOfPeopleWanted}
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
                                        variant="contained"
                                        onClick={() => {
                                            setSelectedJobOffer(offer);
                                            setOpen(true);
                                        }}
                                    >
                                        Apply
                                    </Button>
                                </div>
                            </CardContent>
                        </Card>
                    </Grid>
                ))}
            </List>

            <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Apply for {selectedJobOffer?.title}</DialogTitle>
                <DialogContent>
                    <TextField
                        fullWidth
                        label="First Name"
                        value={applicationData.firstName}
                        onChange={(e) =>
                            setApplicationData({
                                ...applicationData,
                                firstName: e.target.value,
                            })
                        }
                    />
                    <TextField
                        fullWidth
                        label="Last Name"
                        value={applicationData.lastName}
                        onChange={(e) =>
                            setApplicationData({
                                ...applicationData,
                                lastName: e.target.value,
                            })
                        }
                    />
                    <TextField
                        fullWidth
                        label="Email"
                        value={applicationData.email}
                        onChange={(e) =>
                            setApplicationData({
                                ...applicationData,
                                email: e.target.value,
                            })
                        }
                    />
                    <TextField
                        fullWidth
                        label="Phone Number"
                        value={applicationData.phoneNumber1}
                        onChange={(e) =>
                            setApplicationData({
                                ...applicationData,
                                phoneNumber1: e.target.value,
                            })
                        }
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={handleApply} variant="contained">
                        Submit Application
                    </Button>
                </DialogActions>
            </Dialog>
        </Container>
    );
};

export default PublicJobOffers;
