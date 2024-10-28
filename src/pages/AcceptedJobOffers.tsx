import axios from "axios";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import { Link, useNavigate } from "react-router-dom";

const AcceptedJobOffers = () => {
    const [jobOffers, setJobOffers] = useState([]);
    const { auth } = useAuth();
    const navigate = useNavigate();

    const fetchJobOffers = async () => {
        try {
            const response = await axios.get(
                "http://localhost:3000/api/accepted-application/",
                {
                    headers: {
                        Authorization: `Bearer ${auth.token}`,
                    },
                }
            );
            setJobOffers(response.data.AcceptedApplications);
        } catch (error) {
            console.error("Error fetching job offers:", error);
        }
    };

    useEffect(() => {
        fetchJobOffers();
    }, []);

    return (
        <div>
            <h3 className="mt-5">Accepted Job Offers</h3>
            <div>
                <ul className="list-unstyled">
                    {jobOffers?.map((offer) => (
                        <li key={offer._id} className="card mb-3">
                            <div className="card-body">
                                <h5 className="card-title">{offer.title}</h5>
                                <p className="card-text">
                                    <strong>Tag:</strong> {offer.tag}
                                </p>
                                <p className="card-text">
                                    <strong>Created At:</strong>{" "}
                                    {new Date(
                                        offer.createdAt
                                    ).toLocaleDateString()}
                                </p>
                                <h6>Applications:</h6>
                                <ul className="list-unstyled">
                                    {offer.applications.map((application) => (
                                        <li
                                            key={application._id}
                                            className="card mb-3"
                                        >
                                            <div className="card-body">
                                                <h6 className="card-title">
                                                    {application.firstName}{" "}
                                                    {application.lastName}
                                                </h6>
                                                <p className="card-text">
                                                    <strong>Email:</strong>{" "}
                                                    {application.email}
                                                </p>
                                                <p className="card-text">
                                                    <strong>Status:</strong>{" "}
                                                    {application.status}
                                                </p>
                                                <p className="card-text">
                                                    <strong>Applied On:</strong>{" "}
                                                    {new Date(
                                                        application.createdAt
                                                    ).toLocaleDateString()}
                                                </p>
                                                <button
                                                    className="btn btn-primary"
                                                    onClick={() =>
                                                        navigate(
                                                            `/application/${application._id}`
                                                        )
                                                    }
                                                >
                                                    View
                                                </button>
                                            </div>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default AcceptedJobOffers;
