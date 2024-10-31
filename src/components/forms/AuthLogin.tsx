import { Box, Typography, Stack, Alert, Snackbar } from "@mui/material";
import CustomTextField from "./CustomTextField";
import { Link, useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { LoadingButton } from "@mui/lab";
import { baseUrl } from "../../../constant";
import { useState } from "react";

interface LoginType {
    title?: string;
    subtitle?: JSX.Element | JSX.Element[];
    subtext?: JSX.Element | JSX.Element[];
    login: (token: string, user: any) => void;
}

const validationSchema = Yup.object({
    email: Yup.string()
        .email("Please enter a valid email address.")
        .required("Email is required."),
    password: Yup.string(),
});

const initialValues = {
    email: "",
    password: "",
};

const AuthLogin = ({ title, subtitle, subtext, login }: LoginType) => {
    const navigate = useNavigate();
    const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
    const [snackbarMessage, setSnackbarMessage] = useState<string>("");
    const [snackbarSeverity, setSnackbarSeverity] = useState<
        "error" | "success"
    >("error");

    const handleSubmit = async (values: {
        email: string;
        password: string;
    }) => {
        try {
            const response = await axios.post(`${baseUrl}/auth/login`, {
                email: values.email,
                password: values.password,
            });

            const { token, user } = response.data;
            console.log(token);
            console.log(user);

            // Regular login flow if no password reset is required
            login(token, user);
            navigate("/dashboard/job-offers");
        } catch (error: any) {
            if (
                error.response &&
                error.response.status === 400 &&
                error.response.data.message === "Password must be changed"
            ) {
                const { token } = error.response.data;
                console.log("Password must be changed, token:", token);
                navigate("/checkEmail", { state: { token } });
            } else if (
                error.response &&
                error.response.data &&
                error.response.data.message
            ) {
                setSnackbarMessage(error.response.data.message);
            } else {
                setSnackbarMessage("Login failed. Please try again.");
            }
            setSnackbarSeverity("error");
            setSnackbarOpen(true);
        }
    };

    const handleSnackbarClose = (
        event?: React.SyntheticEvent | Event,
        reason?: string
    ) => {
        if (reason === "clickaway") {
            return;
        }
        setSnackbarOpen(false);
    };
    return (
        <>
            <Snackbar
                open={snackbarOpen}
                autoHideDuration={6000}
                onClose={handleSnackbarClose}
            >
                <Alert
                    onClose={handleSnackbarClose}
                    severity={snackbarSeverity}
                    sx={{ width: "100%" }}
                >
                    {snackbarMessage}
                </Alert>
            </Snackbar>
            <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                onSubmit={handleSubmit}
            >
                {({ isSubmitting }) => (
                    <Form>
                        {title && (
                            <Typography fontWeight="700" variant="h2" mb={1}>
                                {title}
                            </Typography>
                        )}

                        {subtext}

                        <Stack>
                            <Box>
                                <Typography
                                    variant="subtitle1"
                                    fontWeight={600}
                                    component="label"
                                    htmlFor="email"
                                    mb="5px"
                                >
                                    Email
                                </Typography>
                                <Field
                                    name="email"
                                    as={CustomTextField}
                                    variant="outlined"
                                    fullWidth
                                    placeholder="Enter your email"
                                />
                                <ErrorMessage name="email" component="div" />
                            </Box>
                            <Box mt="25px">
                                <Typography
                                    variant="subtitle1"
                                    fontWeight={600}
                                    component="label"
                                    htmlFor="password"
                                    mb="5px"
                                >
                                    Password
                                </Typography>
                                <Field
                                    name="password"
                                    as={CustomTextField}
                                    type="password"
                                    variant="outlined"
                                    fullWidth
                                    placeholder="Enter your password"
                                />
                                <ErrorMessage name="password" component="div" />
                            </Box>
                            <Stack
                                justifyContent="space-between"
                                direction="row"
                                alignItems="center"
                                my={2}
                            >
                                <Box />
                                <Typography
                                    component={Link}
                                    to="/forget"
                                    fontWeight="500"
                                    sx={{
                                        textDecoration: "none",
                                        color: "primary.main",
                                    }}
                                >
                                    Forgot Password?
                                </Typography>
                            </Stack>
                        </Stack>
                        <Box>
                            <LoadingButton
                                color="primary"
                                variant="contained"
                                size="large"
                                fullWidth
                                type="submit"
                                loading={isSubmitting}
                            >
                                Sign In
                            </LoadingButton>
                        </Box>
                        {subtitle}
                    </Form>
                )}
            </Formik>
        </>
    );
};

export default AuthLogin;
