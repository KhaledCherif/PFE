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
import { LoadingButton } from "@mui/lab";

interface User {
    _id: string;
    isActive: boolean;
}

interface UserFormStatusProps {
    currentUser?: any;
    onSubmit: (user: User) => void;
    mode: "edit";
}

const validationSchema = Yup.object({
    isActive: Yup.boolean().required("Status is required."),
});

const UserFormStatus: React.FC<UserFormStatusProps> = ({
    currentUser,
    onSubmit,
    mode,
}) => {
    const [snackbarOpen, setSnackbarOpen] = React.useState<boolean>(false);
    const [snackbarMessage, setSnackbarMessage] = React.useState<string>("");
    const [snackbarSeverity, setSnackbarSeverity] = React.useState<
        "error" | "success"
    >("success");

    const formik = useFormik({
        initialValues: {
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
            set;
        },
    });

    const handleSnackbarClose = (reason?: string) => {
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

export default UserFormStatus;
