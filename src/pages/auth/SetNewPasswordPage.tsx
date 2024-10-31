import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import PageContainer from "../../components/layout/Container";
import { Box, Card, Typography, Stack, Grid2 } from "@mui/material";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { LoadingButton } from "@mui/lab";
import CustomTextField from "../../components/forms/CustomTextField";
import Navbar from "../../components/layout/Navbar";

const validationSchema = Yup.object({
    password: Yup.string().required("Password is required."),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password"), null], "Passwords must match")
        .required("Confirm Password is required."),
});

const initialValues = {
    password: "",
    confirmPassword: "",
};

const SetNewPasswordPage = () => {
    const navigate = useNavigate();
    const { token } = useParams();

    const handleSubmit = async (values) => {
        try {
            await axios.put(
                `http://localhost:3000/api/auth/reset-password/${token}`,
                {
                    newPassword: values.password,
                }
            );
            navigate("/login");
        } catch (error) {
            console.log("Error resetting password:", error);
        }
    };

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
                                    width: "800px",
                                    maxWidth: "450px",
                                    margin: "auto",
                                    mt: 5,
                                }}
                            >
                                <Formik
                                    initialValues={initialValues}
                                    validationSchema={validationSchema}
                                    onSubmit={handleSubmit}
                                >
                                    {({ isSubmitting }) => (
                                        <Form>
                                            <Typography variant="h4" mb={1}>
                                                Set New Password
                                            </Typography>
                                            <Stack>
                                                <Box mt="25px">
                                                    <Typography
                                                        variant="subtitle1"
                                                        fontWeight={600}
                                                    >
                                                        Password
                                                    </Typography>
                                                    <Field
                                                        name="password"
                                                        as={CustomTextField}
                                                        type="password"
                                                        fullWidth
                                                        placeholder="Enter your password"
                                                    />
                                                    <ErrorMessage
                                                        name="password"
                                                        component="div"
                                                    />
                                                </Box>
                                                <Box mt="25px">
                                                    <Typography
                                                        variant="subtitle1"
                                                        fontWeight={600}
                                                    >
                                                        Confirm Password
                                                    </Typography>
                                                    <Field
                                                        name="confirmPassword"
                                                        as={CustomTextField}
                                                        type="password"
                                                        fullWidth
                                                        placeholder="Confirm your password"
                                                    />
                                                    <ErrorMessage
                                                        name="confirmPassword"
                                                        component="div"
                                                    />
                                                </Box>
                                            </Stack>
                                            <Box>
                                                <LoadingButton
                                                    color="primary"
                                                    variant="contained"
                                                    size="large"
                                                    fullWidth
                                                    type="submit"
                                                    loading={isSubmitting}
                                                    sx={{ mt: "20px" }}
                                                >
                                                    Confirm
                                                </LoadingButton>
                                            </Box>
                                        </Form>
                                    )}
                                </Formik>
                            </Card>
                        </Box>
                    </Grid2>
                </Grid2>
            </Box>
        </PageContainer>
    );
};

export default SetNewPasswordPage;
