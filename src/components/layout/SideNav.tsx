import { Link } from "react-router-dom";
import "../../assets/scss/sideNav.scss";

const SideNav = () => {
    return (
        <aside className="side-nav">
            <h2 className="nav-title">Menu</h2>
            <ul className="nav-list">
                <li>
                    <Link to="/dashboard" className="nav-link">
                        Dashboard
                    </Link>
                </li>
                <li>
                    <Link to="/create-offer" className="nav-link">
                        Create Offer
                    </Link>
                </li>
                <li>
                    <Link to="/settings" className="nav-link">
                        Settings
                    </Link>
                </li>
                <li>
                    <Link to="/jobOffers" className="nav-link">
                        Job Offers
                    </Link>
                </li>
            </ul>
        </aside>
    );
};

export default SideNav;
