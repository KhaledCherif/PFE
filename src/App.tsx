import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import Home from "./pages/Home";
import Login from "./pages/Login";
import ProtectedRoute from "./components/routes/ProtectedRoute";
import Dashboard from "./pages/Dashboard/Dashboard";
import CreateOffer from "./pages/Dashboard/CreateOffer";
import Settings from "./pages/Dashboard/Settings";
import JobOffers from "./pages/JobOffers";
import EditJobOffre from "./pages/EditJobOffre";

const App = () => {
    return (
        <AuthProvider>
            <Router>
                <Routes>
                    <Route path="/" element={<Home />} />
                    <Route path="/login" element={<Login />} />

                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute>
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    >
                        <Route path="create-offer" element={<CreateOffer />} />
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
