import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import Loading from "../layout/Loading";
import Cookies from "js-cookie";

interface ProtectedRouteProps {
    children: ReactNode;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ children }) => {
    const { auth, loading } = useAuth();

    if (loading) {
        return <Loading />;
    }

    if (!auth.token) {
        // return <Navigate to="/login" />;
    }

    return <>{children}</>;
};

export default ProtectedRoute;
