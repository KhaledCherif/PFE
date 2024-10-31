import {
    Box,
    Typography,
    Stack,
    Dialog,
    DialogTitle,
    DialogContent,
    Button,
} from "@mui/material";
import CustomTextField from "../../components/forms/CustomTextField";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { LoadingButton } from "@mui/lab";
import { baseUrl } from "../../../constant";
import { useAuth } from "../../context/AuthContext";
import { useState } from "react";

const emailValidationSchema = Yup.object({
    email: Yup.string().email("Please enter a valid email address."),
    password: Yup.string(),
});

const emailInitialValues = {
    email: "",
    password: "",
};

const passwordValidationSchema = Yup.object({
    password: Yup.string().required("Password is required."),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password"), null], "Passwords must match")
        .required("Confirm Password is required."),
});

const passwordInitialValues = {
    password: "",
    confirmPassword: "",
};

const Settings = () => {
    const { auth } = useAuth();

    const [openEmailDialog, setOpenEmailDialog] = useState(false);
    const [openPasswordlDialog, setOpenPasswordDialog] = useState(false);

    const handleEmailSubmit = async (values: {
        email: string;
        password: string;
    }) => {
        try {
            const response = await axios.put(
                `${baseUrl}/user/${auth.user._id}`,
                {
                    email: values.email || "",
                    password: values.password || "",
                }
            );

            // Regular login flow if no password reset is required
            // navigate("/dashboard/job-offers");
            alert("user email updated successfully");
            setOpenEmailDialog(false);
        } catch (error: any) {
            console.log(error);
        }
    };
    const handlePasswordSubmit = async (values: {
        confirmPassword: string;
        password: string;
    }) => {
        try {
            if (values.password != values.confirmPassword) {
                alert("Your password and confirm password must be equals");
                return;
            }
            const response = await axios.put(
                `${baseUrl}/user/${auth.user._id}`,
                {
                    password: values.password || "",
                }
            );

            // Regular login flow if no password reset is required
            // navigate("/dashboard/job-offers");
            alert("user password updated successfully");
            setOpenPasswordDialog(false);
        } catch (error: any) {
            console.log(error);
        }
    };
    return (
        <>
            <Box width="50%">
                <Typography variant="h4" sx={{ marginBottom: "10px" }}>
                    Settings
                </Typography>
                <Button
                    variant="contained"
                    sx={{ marginRight: "10px" }}
                    onClick={() => setOpenEmailDialog(true)}
                >
                    Change email
                </Button>
                <Button
                    variant="contained"
                    onClick={() => setOpenPasswordDialog(true)}
                >
                    Change password
                </Button>
            </Box>
            <Dialog
                open={openEmailDialog}
                onClose={() => setOpenEmailDialog(false)}
                fullWidth={true}
                sx={{ ".MuiPaper-root": { borderRadius: "10px" } }}
            >
                <DialogTitle>Change your email</DialogTitle>
                <DialogContent>
                    <Formik
                        initialValues={emailInitialValues}
                        validationSchema={emailValidationSchema}
                        onSubmit={handleEmailSubmit}
                    >
                        {({ isSubmitting }) => (
                            <Form>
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
                                        <ErrorMessage
                                            name="email"
                                            component="div"
                                        />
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
                                        <ErrorMessage
                                            name="password"
                                            component="div"
                                        />
                                    </Box>
                                </Stack>
                                <Box mt="30px">
                                    <LoadingButton
                                        color="primary"
                                        variant="contained"
                                        size="large"
                                        fullWidth
                                        type="submit"
                                        loading={isSubmitting}
                                    >
                                        Confirm
                                    </LoadingButton>
                                </Box>
                            </Form>
                        )}
                    </Formik>
                </DialogContent>
            </Dialog>
            <Dialog
                open={openPasswordlDialog}
                onClose={() => setOpenPasswordDialog(false)}
                fullWidth={true}
                sx={{ ".MuiPaper-root": { borderRadius: "10px" } }}
            >
                <DialogContent>
                    <Formik
                        initialValues={passwordInitialValues}
                        validationSchema={passwordValidationSchema}
                        onSubmit={handlePasswordSubmit}
                    >
                        {({ isSubmitting }) => (
                            <Form>
                                <Typography variant="h4" mb={1}>
                                    Change Your Password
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
                </DialogContent>
            </Dialog>
        </>
    );
};

export default Settings;
