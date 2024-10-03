import { lazy } from "react";
import { Outlet } from "react-router-dom";

// project imports

const Login = lazy(() => import("../pages/Login"));

const AuthenticationRoutes = {
    path: "/",
    element: <Outlet />,
    children: [
        {
            path: "/login",
            element: <Login />,
        },
    ],
};

export default AuthenticationRoutes;
