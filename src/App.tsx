import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
// import Home from "./pages/Home";
import Login from "./pages/login/Login";
import ProtectedRoute from "./components/routes/ProtectedRoute";
import Dashboard from "./pages/Dashboard/Dashboard";
import Settings from "./pages/Dashboard/Settings";
import JobOffers from "./pages/JobOffers";
import EditJobOffre from "./pages/EditJobOffre";
import Forget from "./pages/login/forget";
import JobOffer from "./pages/JobOffer";
import Application from "./pages/Application";
import PublicJobOffers from "./pages/PublicJobOffers";
import CompleteApplication from "./pages/CompleteApplication";

const App = () => {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    <Route path="/login" element={<Login />} />
                    <Route path="/forget" element={<Forget />} />
                    <Route path="/publicOffers" element={<PublicJobOffers />} />
                    <Route path="jobOffer/:id" element={<JobOffer />} />
                    <Route path="application/:id" element={<Application />} />
                    <Route
                        path="completeApplication/:id"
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
                        <Route path="settings" element={<Settings />} />
                        <Route path="jobOffers" element={<JobOffers />} />
                        <Route path="editJobOffre" element={<EditJobOffre />} />
                    </Route>
                </Routes>
            </Router>
        </AuthProvider>
    );
};

export default App;
