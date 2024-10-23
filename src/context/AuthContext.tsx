import {
    createContext,
    useState,
    useContext,
    ReactNode,
    useEffect,
} from "react";
import Cookies from "js-cookie";
import axios from "axios";

interface AuthState {
    token: string | null;
    user: any;
}

interface AuthContextType {
    auth: AuthState;
    login: (token: string, user: any) => void;
    logout: () => void;
    loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({
    children,
}) => {
    const [auth, setAuth] = useState<AuthState>({ token: null, user: null });
    const [loading, setLoading] = useState(true); // Loading state to track initial authentication check
    const [user, setUser] = useState({
        createdAt: "",
        email: "",
        isActive: "",
        isChanged: "",
        name: "",
        password: "",
        prename: "",
        role: "",
        updatedAt: "",
        __v: "",
        _id: "",
    });

    useEffect(() => {
        setLoading(false);
    }, []);

    const fetchUser = async (token: any, _id: number) => {
        const response = await axios.get(
            `http://localhost:3000/api/user/${_id}`,
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                },
            }
        );
        const data = await response.data;
        setUser(data);
    };

    const login = (token: string, user: any) => {
        setAuth({ token, user });
        Cookies.set("authToken", token);
        setUser(user);
    };

    const logout = () => {
        setAuth({ token: null, user: null });
        Cookies.remove("authToken");
        Cookies.remove("_id");
    };

    return (
        <AuthContext.Provider
            value={{ auth, login, logout, loading, user, fetchUser }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};
