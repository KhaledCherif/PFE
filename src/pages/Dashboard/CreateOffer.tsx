import { useState } from "react";
import { Formik, Form } from "formik";
import { useAuth } from "../../context/AuthContext";
import * as Yup from "yup";
import axios from "axios";
import {
    Button,
    TextField,
    Grid,
    Typography,
    Container,
    Box,
    FormControl,
    FormControlLabel,
    RadioGroup,
    Radio,
} from "@mui/material";

// Validation schema using Yup
const validationSchema = Yup.object({
    title: Yup.string().required("Title is required."),
    description: Yup.string().required("Description is required."),
    numberOfPeopleWanted: Yup.number().required(
        "Number of people wanted is required."
    ),
    endDate: Yup.date().required("End date is required."),
});

const CreateOffer = ({ setEditFirstDialogOpen: boolean }) => {
    const { auth } = useAuth();

    const [newJobOffer, setNewJobOffer] = useState({
        title: "",
        description: "",
        numberOfPeopleWanted: "",
        tags: [],
        endDate: "",
    });

    // Handle tag change
    const handleTagChange = (event: any) => {
        const selectedTag = event.target.value;
        setNewJobOffer((prev) => ({
            ...prev,
            tags: [...prev.tags, selectedTag],
        }));
    };

    const handleSubmit = async (values: any) => {
        try {
            await axios.post(
                "http://localhost:3000/api/jobOffer/",
                {
                    user: auth.user?._id,
                    ...values,
                    tags: newJobOffer.tags,
                },
                {
                    headers: {
                        Authorization: `Bearer ${auth.token}`,
                    },
                }
            );

            setEditFirstDialogOpen(false);
        } catch (error: any) {
            if (
                error.response &&
                error.response.data &&
                error.response.data.message
            ) {
                alert(error.response.data.message);
            } else {
                alert("Creation failed. Please try again.");
            }
        }
    };

    return (
        <Container maxWidth="sm">
            <Box mt={4}>
                <Formik
                    initialValues={newJobOffer}
                    validationSchema={validationSchema}
                    onSubmit={handleSubmit}
                    enableReinitialize
                >
                    {({
                        handleChange,
                        handleBlur,
                        values,
                        touched,
                        errors,
                    }) => (
                        <Form>
                            <Grid container spacing={2}>
                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        id="title"
                                        name="title"
                                        label="Title"
                                        variant="outlined"
                                        value={values.title}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        error={
                                            touched.title &&
                                            Boolean(errors.title)
                                        }
                                        helperText={
                                            touched.title && errors.title
                                        }
                                    />
                                </Grid>

                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        id="description"
                                        name="description"
                                        label="Description"
                                        variant="outlined"
                                        multiline
                                        rows={4}
                                        value={values.description}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        error={
                                            touched.description &&
                                            Boolean(errors.description)
                                        }
                                        helperText={
                                            touched.description &&
                                            errors.description
                                        }
                                    />
                                </Grid>

                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        id="numberOfPeopleWanted"
                                        name="numberOfPeopleWanted"
                                        label="Number of People Wanted"
                                        type="number"
                                        variant="outlined"
                                        value={values.numberOfPeopleWanted}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        error={
                                            touched.numberOfPeopleWanted &&
                                            Boolean(errors.numberOfPeopleWanted)
                                        }
                                        helperText={
                                            touched.numberOfPeopleWanted &&
                                            errors.numberOfPeopleWanted
                                        }
                                    />
                                </Grid>

                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        id="endDate"
                                        name="endDate"
                                        label="End Date"
                                        type="date"
                                        variant="outlined"
                                        InputLabelProps={{
                                            shrink: true,
                                        }}
                                        value={values.endDate}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                        error={
                                            touched.endDate &&
                                            Boolean(errors.endDate)
                                        }
                                        helperText={
                                            touched.endDate && errors.endDate
                                        }
                                    />
                                </Grid>

                                <Grid item xs={12}>
                                    <FormControl component="fieldset">
                                        <Typography variant="h6">
                                            Tags
                                        </Typography>
                                        <RadioGroup
                                            name="tags"
                                            value={newJobOffer.tags}
                                            onChange={handleTagChange}
                                        >
                                            {["IIT", "ISB", "ISA", "NAU"].map(
                                                (tag) => (
                                                    <FormControlLabel
                                                        key={tag}
                                                        value={tag}
                                                        control={<Radio />}
                                                        label={tag}
                                                    />
                                                )
                                            )}
                                        </RadioGroup>
                                    </FormControl>
                                </Grid>

                                <Grid item xs={12}>
                                    <Button
                                        color="primary"
                                        variant="contained"
                                        fullWidth
                                        type="submit"
                                    >
                                        Confirm
                                    </Button>
                                </Grid>
                            </Grid>
                        </Form>
                    )}
                </Formik>
            </Box>
        </Container>
    );
};

export default CreateOffer;
