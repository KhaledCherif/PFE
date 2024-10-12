import { Formik, Form, Field, ErrorMessage } from "formik";
import { useAuth } from "../../context/AuthContext";
import * as Yup from "yup";
import axios from "axios";

const initialValues = {
    title: "",
    numberOfPeopleWanted: 0,
};

const validationSchema = Yup.object({
    title: Yup.string().required("Title is required."),
    numberOfPeopleWanted: Yup.number().required(
        "numberOfPeopleWanted is required."
    ),
});

const CreateOffer = () => {
    const { auth } = useAuth();

    const handleSubmit = async (values: {
        title: string;
        numberOfPeopleWanted: number;
    }) => {
        try {
            await axios.post(
                "http://localhost:3000/api/jobOffer/",
                {
                    user: auth.user?._id,
                    title: values.title,
                    numberOfPeopleWanted: values.numberOfPeopleWanted,
                },
                {
                    headers: {
                        Authorization: `Bearer ${auth.token}`,
                    },
                }
            );
            alert("Created Successfuly");
        } catch (error: any) {
            if (
                error.response &&
                error.response.data &&
                error.response.data.message
            ) {
                alert(error.response.data.message);
            } else {
                alert("Login failed. Please try again.");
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
            {() => (
                <Form className="form-contact contact_form">
                    <div className="form-group mb-3">
                        <label htmlFor="title" className="form-label">
                            Title
                        </label>
                        <Field
                            name="title"
                            type="title"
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
                            Number of people wanted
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
                    <button type="submit" className="btn">
                        Confirm
                    </button>
                </Form>
            )}
        </Formik>
    );
};

export default CreateOffer;
