import { Box, Typography, Stack, Alert, Snackbar } from "@mui/material";
import CustomTextField from "./CustomTextField";
import { useNavigate } from "react-router-dom";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import axios from "axios";
import { LoadingButton } from "@mui/lab";
import { baseUrl } from "../../../constant";
import { useState } from "react";

interface ForgotPasswordType {
  title?: string;
  subtitle?: JSX.Element | JSX.Element[];
}

const validationSchema = Yup.object({
  email: Yup.string()
    .email("Please enter a valid email address.")
    .required("Email is required."),
});

const initialValues = {
  email: "",
};

const ForgotPassword = ({ title, subtitle }: ForgotPasswordType) => {
  const navigate = useNavigate();
  const [snackbarOpen, setSnackbarOpen] = useState<boolean>(false);
  const [snackbarMessage, setSnackbarMessage] = useState<string>("");
  const [snackbarSeverity, setSnackbarSeverity] = useState<"error" | "success">(
    "error"
  );

  const handleSubmit = async (values: { email: string }) => {
    try {
      await axios.post(`${baseUrl}/auth/forgot-password`, {
        email: values.email,
      });
      setSnackbarMessage("Password recovery email sent successfully.");
      setSnackbarSeverity("success");
      setSnackbarOpen(true);
      navigate("/login");
    } catch (error: any) {
      if (
        error.response &&
        error.response.data &&
        error.response.data.message
      ) {
        setSnackbarMessage(error.response.data.message);
      } else {
        setSnackbarMessage("Failed to send recovery email. Please try again.");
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

            <Stack my={2}>
              <Box>
                <Typography
                  variant="subtitle1"
                  fontWeight={600}
                  component="label"
                  htmlFor="email"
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
                Send Recovery Email
              </LoadingButton>
            </Box>
            {subtitle}
          </Form>
        )}
      </Formik>
    </>
  );
};

export default ForgotPassword;
