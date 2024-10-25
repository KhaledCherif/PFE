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
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            >
              <Route path="job-offers" element={<JobOffersList />} />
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

{
  /* <Route path="editJobOffre" element={<EditJobOffre />} />
  <Route path="/publicOffers" element={<PublicJobOffers />} />
  <Route path="jobOffer/:id" element={<JobOffer />} />
  <Route path="application/:id" element={<Application />} /> /
   <Route
              path="completeApplication/:id"
              element={<CompleteApplication />}
            />
  */
}

//   import EditJobOffre from "./pages/EditJobOffre";
// import JobOffer from "./pages/jobOffer";
// import Application from "./pages/Application";
// import PublicJobOffers from "./pages/PublicJobOffers";
// import CompleteApplication from "./pages/CompleteApplication";
