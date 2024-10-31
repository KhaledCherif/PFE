import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/routes/ProtectedRoute";
import Dashboard from "./pages/dashboard/Dashboard";
import Settings from "./pages/dashboard/Settings";
import Forget from "./pages/auth/Forget";
import Home from "./pages/public/Home";
import Login from "./pages/auth/Login";
import NotFound from "./pages/public/NotFound";
import { CssBaseline, ThemeProvider } from "@mui/material";
import JobOffersList from "./pages/dashboard/JobOffersList";
import { baselightTheme } from "./theme/DefaultColors";
import JobOfferDetails from "./pages/dashboard/JobOfferDetails";
import JobOfferApplicationsByTitle from "./pages/dashboard/JobOfferApplicationsByTitle";
import Application from "./pages/dashboard/Application";
import ReservedApplication from "./pages/dashboard/ReservedApplication";
import JobOfferList from "./pages/public/JobOfferList";
import CompleteApplication from "./pages/public/Application";
import ReservedJobOffers from "./pages/dashboard/ReservedJobOffers";
import AcceptedJobOffers from "./pages/dashboard/AcceptedJobOffers";

const App = () => {
    return (
        <AuthProvider>
            <ThemeProvider theme={baselightTheme}>
                <CssBaseline />
                <Router>
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/login" element={<Login />} />
                        <Route path="/forget" element={<Forget />} />
                        <Route path="/job-offers" element={<JobOfferList />} />
                        <Route
                            path="/application/:id"
                            element={<CompleteApplication />}
                        />

                        <Route
                            path="/dashboard"
                            element={
                                <ProtectedRoute>
                                    <Dashboard />
                                </ProtectedRoute>
                            }
                        >
                            <Route
                                path="job-offers"
                                element={<JobOffersList />}
                            />
                            <Route
                                path="job-offer/:id"
                                element={<JobOfferDetails />}
                            />
                            <Route
                                path="job-offer/title/:title"
                                element={<JobOfferApplicationsByTitle />}
                            />
                            <Route
                                path="reserved-job-offers"
                                element={<ReservedJobOffers />}
                            />
                            <Route
                                path="accepted-job-offers"
                                element={<AcceptedJobOffers />}
                            />
                            <Route
                                path="application/:id"
                                element={<Application />}
                            />
                            <Route
                                path="reserved-application/:id"
                                element={<ReservedApplication />}
                            />
                            <Route path="settings" element={<Settings />} />
                            <Route path="*" element={<NotFound />} />
                        </Route>
                        <Route path="*" element={<NotFound />} />
                    </Routes>
                </Router>
            </ThemeProvider>
        </AuthProvider>
    );
};

export default App;
