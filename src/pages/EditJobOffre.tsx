import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

interface JobOffre {
    title: string;
    numberOfPeopleWanted: number;
    _id: string;
}

interface LocationState {
    jobOffre: JobOffre;
}

const validationSchema = Yup.object({
    title: Yup.string().required("Title is required."),
    numberOfPeopleWanted: Yup.number().required(
        "Number of people wanted is required."
    ),
});

const EditJobOffre: React.FC = () => {
    const { auth } = useAuth();
    const location = useLocation() as { state: LocationState };
    const { jobOffre } = location.state;

    const initialValues = {
        title: jobOffre.title,
        numberOfPeopleWanted: jobOffre.numberOfPeopleWanted,
        _id: jobOffre._id,
    };

    const handleSubmit = async (values: JobOffre) => {
        try {
            await axios.put(
                `http://localhost:3000/api/jobOffer/${jobOffre._id}/`,
                {
                    user: auth.user?._id,
                    ...values,
                },
                {
                    headers: {
                        Authorization: `Bearer ${auth.token}`,
                    },
                }
            );
            alert("Job offer updated successfully");
        } catch (error: any) {
            if (error.response && error.response.data.message) {
                alert(error.response.data.message);
            } else {
                alert("Failed to update job offer. Please try again.");
            }
        }
    };

    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
            enableReinitialize
        >
            {({ values }) => (
                <Form className="form-contact contact_form">
                    <div className="form-group mb-3">
                        <label htmlFor="title" className="form-label">
                            Title
                        </label>
                        <Field
                            name="title"
                            type="text"
                            className="form-control"
                        />
                        <ErrorMessage
                            name="title"
                            component="div"
                            className="text-danger"
                        />
                    </div>

                    <div className="form-group mb-3">
                        <label
                            htmlFor="numberOfPeopleWanted"
                            className="form-label"
                        >
                            Number of People Wanted
                        </label>
                        <Field
                            name="numberOfPeopleWanted"
                            type="number"
                            className="form-control"
                        />
                        <ErrorMessage
                            name="numberOfPeopleWanted"
                            component="div"
                            className="text-danger"
                        />
                    </div>

                    <button type="submit" className="btn btn-primary">
                        Confirm
                    </button>
                </Form>
            )}
        </Formik>
    );
};

export default EditJobOffre;
