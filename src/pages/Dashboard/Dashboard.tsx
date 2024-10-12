import { Link, Outlet } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Dashboard = () => {
    const { auth, logout } = useAuth();

    return (
        <div className="dashboard-container">
            <aside className="sidebar">
                <h2>Dashboard</h2>
                <ul>
                    <li>
                        <Link to="create-offer" className="text-primary">
                            {" "}
                            Create Offer
                        </Link>
                    </li>
                    <li>
                        <Link to="settings" className="text-primary">
                            Settings
                        </Link>
                    </li>
                    <li>
                        <Link to="jobOffers" className="text-primary">
                            Job Offers
                        </Link>
                    </li>
                    <li>
                        <button className="btn" onClick={logout}>
                            Logout
                        </button>
                    </li>
                </ul>
            </aside>
            <main className="main-content">
                <h1>Welcome, {auth.user?.name} </h1>
                <Outlet />
            </main>
        </div>
    );
};

export default Dashboard;
