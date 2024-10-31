import { useNavigate, useParams } from "react-router-dom";
import PageContainer from "../../components/layout/Container";
import { Box, Card, Grid2, Typography, Button } from "@mui/material";
import Navbar from "../../components/layout/Navbar";

const CheckEmail = () => {
    const navigate = useNavigate();

    return (
        <PageContainer title="Set New Password">
            <Box
                sx={{
                    position: "relative",
                    "&:before": {
                        content: '""',
                        background:
                            "radial-gradient(#d2f1df, #d3d7fa, #bad8f4)",
                        backgroundSize: "400% 400%",
                        animation: "gradient 15s ease infinite",
                        position: "absolute",
                        height: "100%",
                        width: "100%",
                        opacity: "0.3",
                    },
                }}
            >
                <Grid2
                    container
                    spacing={0}
                    justifyContent="center"
                    sx={{ height: "100vh" }}
                >
                    <Grid2
                        item
                        size={{ xs: 12, sm: 12, lg: 4, xl: 3 }}
                        display="flex"
                        justifyContent="center"
                        alignItems="center"
                    >
                        <Box>
                            <Card
                                elevation={9}
                                sx={{
                                    p: 4,
                                    width: "100%",
                                    maxWidth: "450px",
                                    margin: "auto",
                                    mt: 5,
                                    borderRadius: 2,
                                    boxShadow: 3,
                                    backgroundColor: "#f9f9f9",
                                }}
                            >
                                <Typography
                                    variant="h4"
                                    mb={2}
                                    align="center"
                                    fontWeight="bold"
                                >
                                    Check Your Email
                                </Typography>
                                <Typography
                                    variant="body1"
                                    mb={3}
                                    align="center"
                                >
                                    We have sent you an email with instructions
                                    to reset your password. Please check your
                                    inbox and follow the link provided in the
                                    email.
                                </Typography>
                                <Typography
                                    variant="body2"
                                    mb={4}
                                    align="center"
                                    color="textSecondary"
                                >
                                    If you do not see the email, please check
                                    your spam or junk folder.
                                </Typography>
                                <Button
                                    variant="contained"
                                    color="primary"
                                    onClick={() => navigate("/")}
                                    fullWidth
                                >
                                    Return to Home
                                </Button>
                            </Card>
                        </Box>
                    </Grid2>
                </Grid2>
            </Box>
        </PageContainer>
    );
};

export default CheckEmail;
