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

interface JobOffer {
    title: string;
    description: string;
    numberOfPeopleWanted: number;
    tags: string;
}

interface JobOfferFormProps {
    currentOffer?: JobOffer;
    onSubmit: (offer: JobOffer) => void;
    mode: "edit" | "create";
}

const validationSchema = Yup.object({
    title: Yup.string().required("Title is required."),
    description: Yup.string().required("Description is required."),
    numberOfPeopleWanted: Yup.number()
        .required("Number of people wanted is required.")
        .positive("Must be a positive number.")
        .integer("Must be an integer."),
    tags: Yup.string().required("Tag is required."),
});

const JobOfferForm: React.FC<JobOfferFormProps> = ({
    currentOffer,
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
            title: currentOffer?.title || "",
            description: currentOffer?.description || "",
            numberOfPeopleWanted: currentOffer?.numberOfPeopleWanted || 0,
            tags: currentOffer?.tags || "",
        },
        validationSchema,
        onSubmit: (values) => {
            onSubmit(values);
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
                        htmlFor="title"
                        mb="5px"
                    >
                        Title
                    </Typography>
                    <CustomTextField
                        id="title"
                        fullWidth
                        margin="dense"
                        {...formik.getFieldProps("title")}
                        error={
                            formik.touched.title && Boolean(formik.errors.title)
                        }
                        helperText={formik.touched.title && formik.errors.title}
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        htmlFor="description"
                        mb="5px"
                    >
                        Description
                    </Typography>
                    <CustomTextField
                        id="description"
                        fullWidth
                        multiline
                        margin="dense"
                        {...formik.getFieldProps("description")}
                        error={
                            formik.touched.description &&
                            Boolean(formik.errors.description)
                        }
                        helperText={
                            formik.touched.description &&
                            formik.errors.description
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        htmlFor="numberOfPeopleWanted"
                        mb="5px"
                    >
                        Number of People Wanted
                    </Typography>
                    <CustomTextField
                        id="numberOfPeopleWanted"
                        fullWidth
                        type="number"
                        margin="dense"
                        {...formik.getFieldProps("numberOfPeopleWanted")}
                        error={
                            formik.touched.numberOfPeopleWanted &&
                            Boolean(formik.errors.numberOfPeopleWanted)
                        }
                        helperText={
                            formik.touched.numberOfPeopleWanted &&
                            formik.errors.numberOfPeopleWanted
                        }
                    />
                </Box>

                <Box mb={2}>
                    <Typography
                        variant="subtitle1"
                        fontWeight={600}
                        component="label"
                        htmlFor="tags"
                        mb="5px"
                    >
                        Tags
                    </Typography>
                    <RadioGroup
                        value={formik.values.tags}
                        onChange={formik.handleChange}
                        name="tags"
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
                </Box>

                <LoadingButton
                    color="primary"
                    sx={{ borderRadius: "10px" }}
                    variant="contained"
                    fullWidth
                    type="submit"
                    loading={formik.isSubmitting}
                >
                    {mode === "edit" ? "Update" : "Create"} Offer
                </LoadingButton>
            </form>
        </>
    );
};

export default JobOfferForm;
