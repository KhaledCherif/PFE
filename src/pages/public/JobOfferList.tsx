import { useState, useEffect } from "react";
import {
    Button,
    Card,
    Typography,
    CardContent,
    Container,
    Chip,
    CardActions,
} from "@mui/material";

import axios from "axios";
import { baseUrl } from "../../../constant";
import { IconArrowRight, IconTag, IconUsers } from "@tabler/icons-react";
import ApplyJobOfferDialog from "../../components/dashboard/job-offers/Apply";
import PageContainer from "../../components/layout/Container";
import Navbar from "../../components/layout/Navbar";
import Footer from "../../components/layout/Footer";

const JobOfferList = () => {
    const [jobOffers, setJobOffers] = useState<any>([]);
    const [open, setOpen] = useState<boolean>(false);
    const [selectedJobOffer, setSelectedJobOffer] = useState<any>(null);

    useEffect(() => {
        const fetchJobOffers = async () => {
            const response = await axios.get(`${baseUrl}/jobOffer`);
            setJobOffers(response.data);
        };
        fetchJobOffers();
    }, []);

    return (
        <PageContainer title="Job Offers">
            <Navbar />
            <Container style={{ display: "flex", flexDirection: "column" }}>
                <h2>Job Offers</h2>
                {jobOffers.map((offer: any) => (
                    <Card
                        variant="outlined"
                        sx={{
                            transition: "0.3s",
                            "&:hover": {
                                boxShadow: "0 4px 20px rgba(0,0,0,0.2)",
                            },
                            mb: 2,
                            borderRadius: "10px",
                        }}
                    >
                        <CardContent>
                            <Typography
                                variant="h5"
                                component="h2"
                                gutterBottom
                            >
                                {offer.title}
                            </Typography>
                            <Typography
                                variant="body2"
                                color="textSecondary"
                                paragraph
                            >
                                {offer.description ||
                                    "No description available"}
                            </Typography>
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    marginTop: "10px",
                                }}
                            >
                                <IconUsers
                                    size={20}
                                    style={{ marginRight: 8 }}
                                />
                                <Typography variant="caption">
                                    People wanted: {offer.numberOfPeopleWanted}
                                </Typography>
                            </div>
                            <div
                                style={{
                                    display: "flex",
                                    flexWrap: "wrap",
                                    marginTop: "10px",
                                }}
                            >
                                {offer.tags && offer.tags.length > 0 ? (
                                    offer.tags.map(
                                        (tag: any, index: number) => (
                                            <Chip
                                                key={index}
                                                icon={<IconTag size={16} />}
                                                label={tag}
                                                style={{ margin: "2px" }}
                                            />
                                        )
                                    )
                                ) : (
                                    <Typography
                                        variant="caption"
                                        color="textSecondary"
                                    >
                                        No tags available
                                    </Typography>
                                )}
                            </div>
                        </CardContent>
                        <CardActions style={{ justifyContent: "flex-end" }}>
                            <Button
                                variant="contained"
                                color="info"
                                sx={{ borderRadius: "10px" }}
                                endIcon={<IconArrowRight size={16} />}
                                onClick={() => {
                                    setSelectedJobOffer(offer);
                                    setOpen(true);
                                }}
                            >
                                Apply
                            </Button>
                        </CardActions>
                    </Card>
                ))}
                <ApplyJobOfferDialog
                    open={open}
                    setOpen={setOpen}
                    jobOffer={selectedJobOffer}
                />
            </Container>
            <Footer />
        </PageContainer>
    );
};

export default JobOfferList;
