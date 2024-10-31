import React from "react";
import { Box, Snackbar, Alert, Typography } from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import CustomTextField from "./CustomTextField";
import { LoadingButton } from "@mui/lab";

interface ApplyForm {
    firstName: string;
    lastName: string;
    email: string;
    phoneNumber1: string;
}

interface JobOfferFormProps {
    onSubmit: (offer: ApplyForm) => void;
}

const initialValues: ApplyForm = {
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber1: "",
};

const validationSchema = Yup.object({
    firstName: Yup.string().required("First name is required."),
    lastName: Yup.string().required("Last name is required."),
    email: Yup.string()
        .email("Invalid email format")
        .required("Email is required."),
    phoneNumber1: Yup.string().required("Phone number is required."),
});

const ApplyForm: React.FC<JobOfferFormProps> = ({ onSubmit }) => {
    const [snackbarOpen, setSnackbarOpen] = React.useState<boolean>(false);
    const [snackbarMessage, setSnackbarMessage] = React.useState<string>("");
    const [snackbarSeverity, setSnackbarSeverity] = React.useState<
        "error" | "success"
    >("success");

    const formik = useFormik({
        initialValues: initialValues,
        validationSchema,
        onSubmit: (values) => {
            onSubmit(values);
            setSnackbarMessage(`Apllied successfully!`);
            setSnackbarSeverity("success");
            setSnackbarOpen(true);
        },
    });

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
            <form onSubmit={formik.handleSubmit}>
                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        htmlFor="firstName"
                        mb="5px"
                    >
                        First Name
                    </Typography>
                    <CustomTextField
                        id="firstName"
                        fullWidth
                        margin="dense"
                        {...formik.getFieldProps("firstName")}
                        error={
                            formik.touched.firstName &&
                            Boolean(formik.errors.firstName)
                        }
                        helperText={
                            formik.touched.firstName && formik.errors.firstName
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        htmlFor="lastName"
                        mb="5px"
                    >
                        Last Name
                    </Typography>
                    <CustomTextField
                        id="lastName"
                        fullWidth
                        margin="dense"
                        {...formik.getFieldProps("lastName")}
                        error={
                            formik.touched.lastName &&
                            Boolean(formik.errors.lastName)
                        }
                        helperText={
                            formik.touched.lastName && formik.errors.lastName
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        htmlFor="email"
                        mb="5px"
                    >
                        Email
                    </Typography>
                    <CustomTextField
                        id="email"
                        fullWidth
                        margin="dense"
                        {...formik.getFieldProps("email")}
                        error={
                            formik.touched.email && Boolean(formik.errors.email)
                        }
                        helperText={formik.touched.email && formik.errors.email}
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        htmlFor="phoneNumber1"
                        mb="5px"
                    >
                        Phone Number
                    </Typography>
                    <CustomTextField
                        id="phoneNumber1"
                        fullWidth
                        type="number"
                        margin="dense"
                        {...formik.getFieldProps("phoneNumber1")}
                        error={
                            formik.touched.phoneNumber1 &&
                            Boolean(formik.errors.phoneNumber1)
                        }
                        helperText={
                            formik.touched.phoneNumber1 &&
                            formik.errors.phoneNumber1
                        }
                    />
                </Box>

                <LoadingButton
                    color="primary"
                    sx={{ borderRadius: "10px" }}
                    variant="contained"
                    fullWidth
                    type="submit"
                    loading={formik.isSubmitting}
                >
                    Submit Application
                </LoadingButton>
            </form>
        </>
    );
};

export default ApplyForm;
