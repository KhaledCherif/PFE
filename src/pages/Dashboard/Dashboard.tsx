import { useState } from "react";
import SideNav from "../../components/layout/SideNav";
import Header from "../../components/login/header";
import "../../assets/scss/dashboard.scss";

const jobOffersData = [
    { id: 1, title: "Software Engineer" },
    { id: 2, title: "Product Manager" },
    { id: 3, title: "UX Designer" },
];

const Dashboard = () => {
    const [jobOffers, setJobOffers] = useState(jobOffersData);

    const handleCreate = () => {
        // Handle creating a new job offer
        alert("Create new job offer");
    };

    const handleUpdate = (id: number) => {
        // Handle updating the job offer
        alert(`Update job offer ${id}`);
    };

    const handleDelete = (id: number) => {
        // Handle deleting the job offer
        setJobOffers(jobOffers.filter((offer) => offer.id !== id));
        alert(`Deleted job offer ${id}`);
    };

    return (
        <>
            <SideNav />
            <div className="dashboard">
                <main className="main-content">
                    <h1 className="page-title">Job Offers</h1>

                    <ul className="job-offers-list">
                        {jobOffers.map((offer) => (
                            <li key={offer.id} className="job-offer-item">
                                <span className="offer-title">
                                    {offer.title}
                                </span>
                                <div className="offer-actions">
                                    <button
                                        className="action-button create-button"
                                        onClick={handleCreate}
                                    >
                                        Create
                                    </button>
                                    <button
                                        className="action-button update-button"
                                        onClick={() => handleUpdate(offer.id)}
                                    >
                                        Update
                                    </button>
                                    <button
                                        className="action-button delete-button"
                                        onClick={() => handleDelete(offer.id)}
                                    >
                                        Delete
                                    </button>
                                </div>
                            </li>
                        ))}
                    </ul>
                </main>
            </div>
            <Header />
        </>
    );
};

export default Dashboard;
