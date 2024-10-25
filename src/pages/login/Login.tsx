import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../../assets/scss/login/loginform.scss";
import Header from "../../components/login/header";

const initialValues = {
    email: "",
    password: "",
};

const validationSchema = Yup.object({
    email: Yup.string()
        .email("Please enter a valid email address.")
        .required("Email is required."),
    password: Yup.string().required("Password is required."),
});

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (values: {
        email: string;
        password: string;
    }) => {
        try {
            const response = await axios.post(
                "http://localhost:3000/api/auth/login",
                {
                    email: values.email,
                    password: values.password,
                }
            );
            const data = await response.data;
            const { token, user } = data;
            console.log(token);
            login(token, user);
            navigate("/publicOffers");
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
        <body className="background">
            <Header />
            <div className="login-container">
                <div className="login-form">
                    <h2>Sign in to your account</h2>
                    <Formik
                        initialValues={initialValues}
                        validationSchema={validationSchema}
                        onSubmit={handleSubmit}
                    >
                        {() => (
                            <Form>
                                <label htmlFor="email">Email</label>
                                <Field
                                    name="email"
                                    type="email"
                                    placeholder="Enter your email"
                                />
                                <ErrorMessage
                                    name="email"
                                    component="div"
                                    className="text-danger"
                                />

                                <label htmlFor="password">Password</label>
                                <Field
                                    name="password"
                                    type="password"
                                    placeholder="Enter your password"
                                />
                                <ErrorMessage
                                    name="password"
                                    component="div"
                                    className="text-danger"
                                />

                                <div className="forgot-password">
                                    <a href="/Forget">Forgot Password?</a>
                                </div>

                                <button type="submit" className="login-button">
                                    Sign in
                                </button>
                            </Form>
                        )}
                    </Formik>
                </div>
            </div>
        </body>
    );
};

export default Login;
