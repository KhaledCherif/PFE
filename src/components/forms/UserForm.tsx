import React from "react";
import {
    Box,
    RadioGroup,
    FormControlLabel,
    Radio,
    Typography,
    Snackbar,
    Alert,
} from "@mui/material";
import { useFormik } from "formik";
import * as Yup from "yup";
import CustomTextField from "./CustomTextField";
import { LoadingButton } from "@mui/lab";

interface User {
    _id: string;
    name: string;
    prename: string;
    email: string;
    isActive: boolean;
    password?: string;
    confirmPassword?: string;
}

interface UserFormProps {
    currentUser?: any;
    onSubmit: (user: User) => void;
    mode: "edit" | "create";
}

const validationSchema = Yup.object({
    name: Yup.string().required("Full name is required."),
    prename: Yup.string().required("Prename is required."),
    email: Yup.string()
        .email("Invalid email format")
        .required("Email is required."),
    password: Yup.string()
        .min(6, "Password must be at least 6 characters")
        .when("mode", {
            is: "create",
            then: Yup.string().required("Password is required."),
        }),
    confirmPassword: Yup.string()
        .oneOf([Yup.ref("password"), undefined], "Passwords must match")
        .when("mode", {
            is: "create",
            then: Yup.string().required("Confirm password is required."),
        }),
    isActive: Yup.boolean().required("Status is required."),
});

const UserForm: React.FC<UserFormProps> = ({ currentUser, onSubmit, mode }) => {
    const [snackbarOpen, setSnackbarOpen] = React.useState<boolean>(false);
    const [snackbarMessage, setSnackbarMessage] = React.useState<string>("");
    const [snackbarSeverity, setSnackbarSeverity] = React.useState<
        "error" | "success"
    >("success");

    const formik = useFormik({
        initialValues: {
            name: currentUser?.name || "",
            prename: currentUser?.prename || "",
            email: currentUser?.email || "",
            password: "",
            confirmPassword: "",
            isActive: currentUser?.isActive || true,
        },
        validationSchema,
        onSubmit: (values) => {
            onSubmit({
                ...values,
                _id: currentUser?._id || "",
            });
            setSnackbarMessage(
                `${mode === "edit" ? "Updated" : "Created"} successfully!`
            );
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
                        htmlFor="name"
                        mb="5px"
                    >
                        Full Name
                    </Typography>
                    <CustomTextField
                        id="name"
                        fullWidth
                        margin="dense"
                        {...formik.getFieldProps("name")}
                        error={
                            formik.touched.name && Boolean(formik.errors.name)
                        }
                        helperText={formik.touched.name && formik.errors.name}
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        htmlFor="prename"
                        mb="5px"
                    >
                        Prename
                    </Typography>
                    <CustomTextField
                        id="prename"
                        fullWidth
                        margin="dense"
                        {...formik.getFieldProps("prename")}
                        error={
                            formik.touched.prename &&
                            Boolean(formik.errors.prename)
                        }
                        helperText={
                            formik.touched.prename && formik.errors.prename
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
                        htmlFor="password"
                        mb="5px"
                    >
                        Password
                    </Typography>
                    <CustomTextField
                        id="password"
                        fullWidth
                        type="password"
                        margin="dense"
                        {...formik.getFieldProps("password")}
                        error={
                            formik.touched.password &&
                            Boolean(formik.errors.password)
                        }
                        helperText={
                            formik.touched.password && formik.errors.password
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        htmlFor="confirmPassword"
                        mb="5px"
                    >
                        Confirm Password
                    </Typography>
                    <CustomTextField
                        id="confirmPassword"
                        fullWidth
                        type="password"
                        margin="dense"
                        {...formik.getFieldProps("confirmPassword")}
                        error={
                            formik.touched.confirmPassword &&
                            Boolean(formik.errors.confirmPassword)
                        }
                        helperText={
                            formik.touched.confirmPassword &&
                            formik.errors.confirmPassword
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        htmlFor="isActive"
                        mb="5px"
                    >
                        Status
                    </Typography>
                    <RadioGroup
                        value={formik.values.isActive ? "active" : "inactive"}
                        onChange={(e) =>
                            formik.setFieldValue(
                                "isActive",
                                e.target.value === "active"
                            )
                        }
                        name="isActive"
                    >
                        <FormControlLabel
                            value="active"
                            control={<Radio />}
                            label="Active"
                        />
                        <FormControlLabel
                            value="inactive"
                            control={<Radio />}
                            label="Inactive"
                        />
                    </RadioGroup>
                </Box>

                <LoadingButton
                    color="primary"
                    sx={{ borderRadius: "10px" }}
                    variant="contained"
                    fullWidth
                    type="submit"
                    loading={formik.isSubmitting}
                >
                    {mode === "edit" ? "Update" : "Create"} User
                </LoadingButton>
            </form>
        </>
    );
};

export default UserForm;
