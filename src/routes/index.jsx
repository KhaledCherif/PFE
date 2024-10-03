import { useRoutes } from "react-router-dom";

// routes
import AuthenticationRoutes from "./AuthenticationRoutes";

export default function ThemeRoutes() {
    return useRoutes([AuthenticationRoutes]);
}
