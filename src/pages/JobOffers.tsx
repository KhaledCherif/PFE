import axios from "axios";
import { useState, useEffect } from "React";
import { useAuth } from "../context/AuthContext";
import { Link } from "react-router-dom";

const JobOffers = () => {
    const [jobOffers, setJobOffers] = useState([
        {
            _id: "",
            user: "",
            title: "",
            numberOfPeopleWanted: 0,
            applications: [],
            createdAt: "",
            updatedAt: "",
        },
    ]);
    const { auth } = useAuth();
    const fetchJobOffers = async () => {
        try {
            const response = await axios.get(
                "http://localhost:3000/api/jobOffer/",
                {
                    headers: {
                        Authorization: `Bearer ${auth.token}`,
                    },
                }
            );
            setJobOffers(response.data);
        } catch (error) {
            console.error("Error fetching job offers:", error);
        }
    };
    useEffect(() => {
        fetchJobOffers();
    }, []);

    const handleDelete = async (id: string) => {
        try {
            await axios.delete(`http://localhost:3000/api/jobOffer/${id}`, {
                headers: {
                    Authorization: `Bearer ${auth.token}`,
                },
            });

            setJobOffers((prev) => prev.filter((offre) => offre._id !== id));
            alert("Job offer deleted successfully");
        } catch (error) {
            console.error("Error deleting job offer:", error);
        }
    };
    return (
        <div>
            <h3 className="mt-5">Job Offers</h3>
            <div>
                <ul className="list-unstyled">
                    {jobOffers.map((offer) => (
                        <li key={offer._id} className="card mb-3">
                            <div className="card-body">
                                <h5 className="card-title">{offer.title}</h5>
                                <p className="card-text">
                                    <strong>Number of People Wanted:</strong>{" "}
                                    {offer.numberOfPeopleWanted}
                                    <br />
                                    <strong>Created At:</strong>{" "}
                                    {new Date(
                                        offer.createdAt
                                    ).toLocaleDateString()}
                                </p>
                                <Link
                                    to={`/dashboard/editJobOffre`}
                                    state={{ jobOffre: offer }}
                                >
                                    <button className="btn btn-primary">
                                        Edit
                                    </button>
                                </Link>
                                <button
                                    onClick={() => handleDelete(offer._id)}
                                    className="btn btn-danger m-3"
                                >
                                    Delete
                                </button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default JobOffers;
